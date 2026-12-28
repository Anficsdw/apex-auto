import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from 'node:crypto';
import { readFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import seed from './seed.mjs';
const root=dirname(fileURLToPath(import.meta.url));
const WEEK=7*24*60*60*1000;
const hash=s=>createHash('sha256').update(s).digest('hex');
const fail=(status,message)=>{throw Object.assign(new Error(message),{status})};
const enums={type:['used','new'],gear:['auto','manual','robot','cvt'],fuel:['petrol','diesel','electric','hybrid','gas'],drive:['front','rear','awd'],body:['sedan','suv','coupe','hatch','wagon','minivan','pickup','convertible','liftback']};
function cleanString(v,max,min=0){if(typeof v!=='string'||v.trim().length<min||v.trim().length>max)fail(400,'invalid_fields');return v.trim()}
function listing(v){const c={};for(const k of ['brand','model'])c[k]=cleanString(v[k],80,1);for(const [k,min,max] of [['year',1900,new Date().getFullYear()+1],['price',1,10000000000],['mileage',0,10000000],['power',0,10000]]){if(!Number.isSafeInteger(v[k])||v[k]<min||v[k]>max)fail(400,'invalid_fields');c[k]=v[k]}for(const [k,allowed] of Object.entries(enums)){if(!allowed.includes(v[k]))fail(400,'invalid_fields');c[k]=v[k]}c.city=cleanString(v.city,60,1);
 c.volume=cleanString(v.volume??'',5);
 if(c.volume&&!(/^[0-9]{1,2}(?:[.][0-9])?$/.test(c.volume)&&+c.volume>0&&+c.volume<=25))fail(400,'invalid_fields');
 c.description=cleanString(v.description??'',1800);c.contact=cleanString(v.contact??'',120);c.color='#b93745';return c}
function credentials(v,register){const email=cleanString(v.email,254,3).toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))fail(400,'invalid_email');const password=v.password;if(typeof password!=='string'||password.length<8||password.length>128)fail(400,'invalid_password');return {email,password,...(register?{name:cleanString(v.name,60,1)}:{})}}
async function body(req,max=32768){if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))fail(415,'json_required');let n=0,parts=[];for await(const chunk of req){n+=chunk.length;if(n>max)fail(413,'too_large');parts.push(chunk)}try{const v=JSON.parse(Buffer.concat(parts));if(!v||typeof v!=='object'||Array.isArray(v))throw Error();return v}catch{fail(400,'invalid_json')}}
export function createApp({dbPath=process.env.DB_PATH||resolve(root,'data/apex.sqlite'),secureCookies=process.env.SECURE_COOKIES==='1'}={}){
 if(dbPath!==':memory:')mkdirSync(dirname(dbPath),{recursive:true});const db=new DatabaseSync(dbPath);
 db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE NOT NULL,name TEXT NOT NULL,salt TEXT NOT NULL,password_hash TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS cars(id TEXT PRIMARY KEY,owner_id TEXT REFERENCES users(id) ON DELETE CASCADE,payload TEXT NOT NULL,created INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS favorites(user_id TEXT REFERENCES users(id) ON DELETE CASCADE,car_id TEXT REFERENCES cars(id) ON DELETE CASCADE,PRIMARY KEY(user_id,car_id));
 CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY,car_id TEXT NOT NULL REFERENCES cars(id) ON DELETE CASCADE,position INTEGER NOT NULL,jpeg BLOB NOT NULL,UNIQUE(car_id,position));
 CREATE TABLE IF NOT EXISTS metadata(key TEXT PRIMARY KEY);
 CREATE INDEX IF NOT EXISTS cars_owner ON cars(owner_id); CREATE INDEX IF NOT EXISTS sessions_exp ON sessions(expires);`);
 if(!db.prepare("SELECT key FROM metadata WHERE key='seed-v1'").get()){db.exec('BEGIN');try{const insert=db.prepare('INSERT INTO cars VALUES(?,NULL,?,?)');for(const c of seed){const {id,...p}=c;insert.run(id,JSON.stringify(p),0)}db.prepare("INSERT INTO metadata VALUES('seed-v1')").run();db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}}
 const q=(sql,...args)=>db.prepare(sql).get(...args),all=(sql,...args)=>db.prepare(sql).all(...args),run=(sql,...args)=>db.prepare(sql).run(...args);
 const publicUser=u=>({id:u.id,email:u.email,name:u.name});
 const carView=(row,user)=>{
  const data=row.owner_id===null?seed.find(c=>c.id===row.id):JSON.parse(row.payload);
  return {...data,id:row.id,mine:!!user&&row.owner_id===user.id,demo:row.owner_id===null,
   seller:row.owner_id?q('SELECT name FROM users WHERE id=?',row.owner_id)?.name:null,
   photos:all('SELECT id FROM photos WHERE car_id=? ORDER BY position',row.id).map(r=>'/api/photos/'+r.id)};
 };
 // One SQLite transaction keeps photos and their parent listing in sync.
 function saveCar(user,id,payload,editing){
  const c=listing(payload);
  const items=payload.photos??[];
  if(!Array.isArray(items)||items.length>5)fail(400,'badPic');
  const pictures=items.map(src=>{
   if(typeof src!=='string')fail(400,'badPic');
   if(editing&&/^\/api\/photos\/[0-9a-f-]{36}$/.test(src)){
    const row=q('SELECT jpeg FROM photos WHERE id=? AND car_id=?',src.split('/').pop(),id);
    if(!row)fail(400,'badPic');
    return row.jpeg;
   }
   if(!src.startsWith('data:image/jpeg;base64,'))fail(400,'badPic');
   const b=Buffer.from(src.slice(23),'base64');
   if(b.length<32||b.length>1600000||b.readUInt16BE()!==0xffd8||
      b.readUInt16BE(b.length-2)!==0xffd9||b.toString('base64')!==src.slice(23))fail(400,'badPic');
   return b;
  });
  db.exec('BEGIN IMMEDIATE');
  try{
   if(editing){
    const changes=run('UPDATE cars SET payload=? WHERE id=? AND owner_id=?',JSON.stringify(c),id,user.id).changes;
    if(!changes)fail(404,'not_found');
    run('DELETE FROM photos WHERE car_id=?',id);
   }else run('INSERT INTO cars VALUES(?,?,?,?)',id,user.id,JSON.stringify(c),Date.now());
   for(const [i,picture] of pictures.entries())run('INSERT INTO photos VALUES(?,?,?,?)',randomUUID(),id,i,picture);
   db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');throw e}
  return carView(q('SELECT * FROM cars WHERE id=?',id),user);
 }

 const cookie=(token,age)=>`apex_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${secureCookies?'; Secure':''}`;
 function token(req){return /(?:^|;\s*)apex_session=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie||'')?.[1]}
 function current(req){const t=token(req);return t?q('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?',hash(t),Date.now()):null}
 function requireUser(u){if(!u)fail(401,'login_required');return u}
 function session(req,res,u){const old=token(req);if(old)run('DELETE FROM sessions WHERE token_hash=?',hash(old));run('DELETE FROM sessions WHERE expires<=?',Date.now());const t=randomBytes(32).toString('hex');run('INSERT INTO sessions VALUES(?,?,?)',hash(t),u.id,Date.now()+WEEK);res.setHeader('Set-Cookie',cookie(t,WEEK/1000))}
 const attempts=new Map();function limit(req){const key=req.socket.remoteAddress,now=Date.now();for(const [k,v] of attempts)if(v.until<=now)attempts.delete(k);const v=attempts.get(key)||{count:0,until:now+600000};if(++v.count>30)fail(429,'try_later');attempts.set(key,v)}
 const index=readFileSync(resolve(root,'public/index.html'));const js=readFileSync(resolve(root,'public/app.js'));
 const server=createServer(async(req,res)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
 const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
 try{const url=new URL(req.url,'http://localhost'),p=url.pathname,m=req.method;
 if(m==='GET'&&(p==='/'||p==='/index.html'||/^\/cars\/[a-zA-Z0-9-]+$/.test(p)||p==='/app.js')){res.writeHead(200,{'Content-Type':p==='/app.js'?'text/javascript; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-cache'});return res.end(p==='/app.js'?js:index)}
 if(!p.startsWith('/api/'))fail(404,'not_found');
 if(!['GET','HEAD'].includes(m)){const origin=req.headers.origin;if(req.headers['sec-fetch-site']==='cross-site'||(origin&&origin!==`http://${req.headers.host}`&&origin!==`https://${req.headers.host}`))fail(403,'origin_denied')}
 const u=current(req);
 const picture=/^\/api\/photos\/([a-f0-9-]{36})$/.exec(p);
 if(picture&&m==='GET'){
  const photo=q('SELECT jpeg FROM photos WHERE id=?',picture[1]);
  if(!photo)fail(404,'not_found');
  res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'private, max-age=120','Content-Security-Policy':"default-src 'none'; sandbox"});
  return res.end(photo.jpeg);
 }
 if(m==='PATCH'&&p==='/api/me'){
  requireUser(u);limit(req);
  const v=await body(req),name=cleanString(v.name,60,1);
  if(v.newPassword){
   const {password}=credentials({email:u.email,password:v.newPassword},false);
   const currentPassword=credentials({email:u.email,password:v.currentPassword},false).password;
   const active=requireUser(current(req));
   if(active.id!==u.id||!timingSafeEqual(scryptSync(currentPassword,active.salt,64),Buffer.from(active.password_hash,'hex')))fail(401,'bad_credentials');
   const salt=randomBytes(16).toString('hex');
   run('UPDATE users SET name=?,salt=?,password_hash=? WHERE id=?',name,salt,scryptSync(password,salt,64).toString('hex'),u.id);
   run('DELETE FROM sessions WHERE user_id=?',u.id);
   session(req,res,u);
  }else run('UPDATE users SET name=? WHERE id=?',name,u.id);
  return json(200,{user:{...publicUser(u),name}});
 }
 if(m==='GET'&&p==='/api/health')return json(200,{ok:true});
 if(m==='GET'&&p==='/api/me')return json(200,{user:u?publicUser(u):null});
 if(m==='POST'&&p==='/api/auth/register'){limit(req);const v=credentials(await body(req),true);if(q('SELECT id FROM users WHERE email=?',v.email))fail(409,'email_exists');const salt=randomBytes(16).toString('hex'),id=randomUUID(),passwordHash=scryptSync(v.password,salt,64).toString('hex');run('INSERT INTO users VALUES(?,?,?,?,?)',id,v.email,v.name,salt,passwordHash);const user={id,email:v.email,name:v.name};session(req,res,user);return json(201,{user})}
 if(m==='POST'&&p==='/api/auth/login'){limit(req);const v=credentials(await body(req),false);const user=q('SELECT * FROM users WHERE email=?',v.email);const digest=scryptSync(v.password,user?.salt||'00000000000000000000000000000000',64);if(!user||!timingSafeEqual(digest,Buffer.from(user.password_hash,'hex')))fail(401,'bad_credentials');session(req,res,user);return json(200,{user:publicUser(user)})}
 if(m==='POST'&&p==='/api/auth/logout'){const t=token(req);if(t)run('DELETE FROM sessions WHERE token_hash=?',hash(t));res.setHeader('Set-Cookie',cookie('',0));return json(200,{ok:true})}
 if(m==='GET'&&p==='/api/cars'){let cars=all('SELECT * FROM cars ORDER BY created DESC,rowid').map(r=>carView(r,u));const f=url.searchParams;for(const k of ['brand','model','city',...Object.keys(enums)])if(f.has(k)&&f.get(k)!=='all')cars=cars.filter(c=>c[k]===f.get(k));for(const [k,prop,sign] of [['minPrice','price',1],['maxPrice','price',-1],['minYear','year',1],['maxYear','year',-1],['maxMileage','mileage',-1]])if(f.has(k)){const v=Number(f.get(k));if(!Number.isFinite(v))fail(400,'invalid_fields');cars=cars.filter(c=>sign*(c[prop]-v)>=0)}const sorts={cheap:(a,b)=>a.price-b.price,expensive:(a,b)=>b.price-a.price,yearSort:(a,b)=>b.year-a.year,mileageSort:(a,b)=>a.mileage-b.mileage};if(Object.hasOwn(sorts,f.get('sort')))cars.sort(sorts[f.get('sort')]);return json(200,{cars})}
 if(m==='POST'&&p==='/api/cars'){
  requireUser(u);
  return json(201,{car:saveCar(u,randomUUID(),await body(req,11000000),false)});
 }
 const match=/^\/api\/cars\/([a-zA-Z0-9-]+)$/.exec(p);
 if(match){
  const row=q('SELECT * FROM cars WHERE id=?',match[1]);
  if(!row)fail(404,'not_found');
  if(m==='GET')return json(200,{car:carView(row,u)});
  requireUser(u);
  if(row.owner_id!==u.id)fail(403,'forbidden');
  if(m==='PUT')return json(200,{car:saveCar(u,row.id,await body(req,11000000),true)});
  if(m==='DELETE'){run('DELETE FROM cars WHERE id=? AND owner_id=?',row.id,u.id);return json(200,{ok:true})}
 }
 if(m==='GET'&&p==='/api/favorites'){requireUser(u);return json(200,{ids:all('SELECT car_id FROM favorites WHERE user_id=?',u.id).map(r=>r.car_id)})}
 const fav=/^\/api\/favorites\/([a-zA-Z0-9-]+)$/.exec(p);if(fav&&['PUT','DELETE'].includes(m)){requireUser(u);if(m==='PUT'){if(!q('SELECT id FROM cars WHERE id=?',fav[1]))fail(404,'not_found');run('INSERT OR IGNORE INTO favorites VALUES(?,?)',u.id,fav[1])}else run('DELETE FROM favorites WHERE user_id=? AND car_id=?',u.id,fav[1]);return json(200,{ok:true})}
 fail(404,'not_found');
 }catch(e){if(!e.status)console.error(e);if(!res.headersSent)json(e.status||500,{error:e.status?e.message:'server_error'});else res.end()}});
 server.on('close',()=>db.close());return server;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){const port=Number(process.env.PORT||3000),host=process.env.HOST||'127.0.0.1';createApp().listen(port,host,()=>console.log(`APEX AUTO: http://${host}:${port}`))}
