/** Parcours des visiteurs types, menu, clavier, calculateur et Diag IA. Aucun envoi réel : tout est intercepté. */
import { ouvrir, TIERS } from './navigateur.mjs'
const base=process.argv[2]??'http://localhost:3100'
const b=await ouvrir()
let ko=0
const log=(...a)=>{const t=a.join(' ');if(t.startsWith('KO')||t.includes('SANS FOCUS'))ko++;console.log(t)}
async function open(path,vp={width:390,height:812}){
  const c=await b.newContext({viewport:vp,reducedMotion:'reduce'}); const sent=[]
  await c.route(TIERS,r=>r.abort())
  await c.route(/formspree\.io/,r=>{sent.push(r.request().postDataJSON());return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"ok":true}'})})
  await c.route('**/api/diag',r=>r.fulfill({status:503,body:'{}'}))
  await c.route('**/api/diag/lead',r=>{sent.push(r.request().postDataJSON());return r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'})})
  const p=await c.newPage(); const ev=[]
  ev.toString=()=>ev.join(', ')
  const pull=async()=>{const l=await p.evaluate(()=>(window.dataLayer||[]).filter(a=>a[0]==='event').map(a=>a[1]+(a[2]?.form?`[${a[2].form}/${a[2].sujet??''}]`:''))).catch(()=>[]);ev.splice(0,ev.length,...l)}
  const w=p.waitForTimeout.bind(p);p.waitForTimeout=async t=>{await w(t);await pull()}
  await p.goto(base+path); await p.waitForTimeout(400); return {p,ev,sent,c}
}
const settle=p=>p.waitForTimeout(700)
async function contact(p){await p.waitForURL('**/contact*');await settle(p);const s=await p.locator('select[name=sujet]').inputValue()
  await p.fill('[name=firstName]','TEST');await p.fill('[name=email]','test@example.com');await p.fill('[name=company]','TEST');await p.fill('textarea','TEST');await p.locator('form input[type=checkbox]').check();await p.click('form button[type=submit]');await p.waitForSelector('[role=status]');return s}
async function journey(name,start,clicks,end){const x=await open(start+'?utm_source=test&utm_medium=qa');try{
  for(const sel of clicks){await x.p.locator(sel).first().click();await settle(x.p)}
  const r=await end(x.p);await settle(x.p);await settle(x.p);log(`OK  ${name} | clics ${clicks.length} | ${r} | ${x.ev.join(', ')} | envoyé: ${x.sent.map(s=>`${s._subject} utm=${s.utm_source} arrivée=${s.pageArrivee}`)}`)
}catch(e){log(`KO  ${name} : ${e.message.split('\n')[0]} @ ${x.p.url()}`)}await x.c.close()}
const m='main '
const wk=async p=>{await p.fill('#prochaine-session [name=firstName]','TEST');await p.fill('#prochaine-session [name=email]','test@example.com');
  await p.click('#prochaine-session button');if(await p.locator('#prochaine-session [role=status]').count())throw new Error('envoyé sans consentement')
  await p.check('#prochaine-session [type=checkbox]');await p.click('#prochaine-session button');await p.waitForSelector('#prochaine-session [role=status]');return 'inscription, consentement exigé'}
await Promise.all([
 journey('1 Découvre l’IA','/',[m+'a[href="/ateliers-ia#participer"]',m+'a[href="#prochaine-session"]'],wk),
 journey('2 Courtier','/expertises',[m+'a[href="/courtiers"]',m+'a[href="/contact?sujet=courtage"]'],contact),
 journey('2b Investir dans un projet IA','/',[m+'a[href="/accompagnements/integration-automatisation"]',m+'a[href="/contact?sujet=integration"]'],contact),
 journey('3b Courtier, atelier','/courtiers',[m+'a[href="/ateliers-ia#participer"]',m+'a[href="/contact?sujet=atelier-entreprise"]'],contact),
 journey('4b Réseau de courtiers','/courtiers',[m+'a[href="/contact?sujet=atelier-reseau"]'],contact),
 journey('3 Stratégie IA','/',[m+'a[href="/accompagnements/conseil-strategie-ia"]',m+'a[href="/contact?sujet=conseil"]'],contact),
 journey('4 Réseau','/',[m+'a[href="/contact?sujet=atelier-reseau"]'],contact),
 journey('5 Dispositifs','/',[m+'a[href="/dispositifs-financements"]',m+'a[href="/contact?sujet=dispositifs"]'],contact),
 journey('Direction IA','/',[m+'a[href="/accompagnements/direction-ia-externalisee"]',m+'a[href="/contact?sujet=direction-ia"]'],contact),
 journey('Partenariat','/a-propos',[m+'a[href="/contact?sujet=partenariat"]'],contact),
 (async()=>{const x=await open('/');try{ // menu mobile + clavier
   await x.p.getByRole('button',{name:/Menu/}).click();await settle(x.p);const n=await x.p.locator('header a:visible').count()
   await x.p.locator('header a[href="/contact"]:visible').last().click();await x.p.waitForURL('**/contact');await settle(x.p)
   const open2=await x.p.locator('header a[href="/ateliers-ia"]:visible').count();log(`${open2?'KO':'OK'}  Menu mobile | ${n} liens, refermé après clic | ${x.ev}`)}catch(e){log('KO  menu',e.message.split('\n')[0])}await x.c.close()})(),
 (async()=>{const x=await open('/',{width:1024,height:800});const seq=[];for(let i=0;i<10;i++){await x.p.keyboard.press('Tab');seq.push(await x.p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e);return e.textContent.trim().slice(0,22)+(s.outlineStyle==='none'&&s.boxShadow==='none'?' SANS FOCUS':'')}))}
   log('Clavier :',seq.join(' > '));await x.c.close()})(),
 (async()=>{const x=await open('/',{width:1280,height:900});try{ // réseaux, crédit photo, vidéo sans YouTube avant accord
   const yt=[];await x.c.route(/youtube|ytimg|googlevideo/,r=>{yt.push(r.request().url());return r.fulfill({status:200,contentType:'text/html',body:'ok'})})
   const t=await x.p.locator('main').innerText();const nets=await x.p.locator('footer a[target=_blank] img').count()
   log(`${nets===4&&t.includes('Photo : Yohann Boulanger · by-photographe')?'OK':'KO'}  Réseaux du footer (${nets}) et crédit photo`)
   const play=x.p.getByRole('button',{name:/^Lire la vidéo/});if(!await play.count())log('--  Vidéo : aucune publiée, section masquée')
   else{await play.first().click();await settle(x.p);const before=yt.length;const ask=await x.p.getByRole('button',{name:'Accepter et lire'}).isVisible()
    await x.p.getByRole('button',{name:'Accepter et lire'}).click();await settle(x.p)
    log(`${ask&&before===0&&yt[0]?.startsWith('https://www.youtube-nocookie.com/embed/')?'OK':'KO'}  Vidéo : rien chez YouTube avant accord (${before}), puis lecteur sans cookies | ${x.ev}`)}
  }catch(e){log('KO  accueil',e.message.split('\n')[0])}await x.c.close()})(),
 (async()=>{const x=await open('/',{width:390,height:844});try{ // section Osez l’IA : un seul événement par clic
   const z=x.p.locator('[data-zone="osez-ia"]');const t=await z.innerText();const src=await z.locator('a[href*="economie.gouv.fr"]').count()
   await z.locator('a[href="/dispositifs-financements"]').click();await x.p.waitForURL('**/dispositifs-financements');await settle(x.p)
   const n=x.ev.length;const goals=await x.p.locator('main').innerText()
   log(`${/80\s%/.test(t)&&t.includes('Objectif 2030')&&src===1&&n===1&&/osez_ia_click/.test(x.ev[0])&&/100\s%/.test(goals)&&/50\s%/.test(goals)?'OK':'KO'}  Section Osez l’IA | source officielle ${src} | ${x.ev}`)
  }catch(e){log('KO  osez-ia',e.message.split('\n')[0])}await x.c.close()})(),
 (async()=>{const x=await open('/calculateur',{width:1280,height:900});try{const f=x.p.locator('main input[inputmode], main input[type=number]');const v=['45','10','4','3','2600'];const n=await f.count();for(let i=0;i<Math.min(n,5);i++)await f.nth(i).fill(v[i])
   await x.p.fill('[name=firstName]','TEST');await x.p.fill('[name=email]','test@example.com');for(const k of await x.p.locator('main form input[type=checkbox]').all())await k.check();await x.p.getByRole('button',{name:'Voir mon résultat'}).click();await settle(x.p)
   const t=await x.p.locator('main').innerText();log(`${/15\s688/.test(t)?'OK':'KO'}  Calculateur | ${x.sent[0]?.coutParAn} | ${x.ev}`)}catch(e){log('KO  calculateur',e.message.split('\n')[0])}await x.c.close()})(),
 (async()=>{const x=await open('/diag');try{await x.p.getByRole('button',{name:'Commencer le diagnostic'}).click();
   for(let i=0;i<40;i++){if(!await x.p.locator('input[type=radio]').count())break;await x.p.locator('input[type=radio]').nth(1).check({force:true});await x.p.locator('main button:enabled, button.bg-signal:enabled').last().click();await x.p.waitForTimeout(120)}
   await settle(x.p);const t=await x.p.locator('body').innerText();const link=await x.p.locator('a[href="/contact"]:visible').count()
   log(`${link&&!/45 min/.test(t)?'OK':'KO'}  Diag IA | résultat affiché, lien projet ${link} | ${x.ev}`)}catch(e){log('KO  diag',e.message.split('\n')[0])}await x.c.close()})(),
])
await b.close()
process.exit(ko?1:0)
