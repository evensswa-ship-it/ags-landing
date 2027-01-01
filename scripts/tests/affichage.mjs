/** Débordements et erreurs de console sur toutes les pages du sitemap, hors articles, à six largeurs. */
import { ouvrir, TIERS } from './navigateur.mjs'
const base=process.argv[2]??'http://localhost:3100'
const xml=await (await fetch(base+'/sitemap.xml')).text()
const pages=[...xml.matchAll(/<loc>https:\/\/www\.agsandco\.fr([^<]*)<\/loc>/g)].map(m=>m[1]||'/')
  .filter((p,i,all)=>!p.startsWith('/blog/')||all.findIndex(x=>x.startsWith('/blog/'))===i).concat('/rencontre')
const widths=[375,390,768,1024,1440,1920]
const b=await ouvrir()
const out=[]
await Promise.all(widths.map(async w=>{
  const c=await b.newContext({viewport:{width:w,height:w<800?812:900},reducedMotion:'reduce'})
  await c.route(TIERS,r=>r.abort())
  await c.route('**/api/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}))
  const p=await c.newPage(); let cur=''
  p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|_vercel/.test(m.text()))out.push(`${w} ${cur} console: ${m.text().slice(0,200)}`)})
  p.on('pageerror',e=>out.push(`${w} ${cur} erreur: ${e.message.slice(0,200)}`))
  for(const path of pages){cur=path
    await p.goto(base+path,{waitUntil:'load'})
    const r=await p.evaluate(()=>({o:document.documentElement.scrollWidth-innerWidth,
      bad:[...document.querySelectorAll('main *, footer *, header *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.right>innerWidth+1&&getComputedStyle(e).position!=='absolute'}).slice(0,3).map(e=>e.tagName+'.'+String(e.className).slice(0,60))}))
    if(r.o>0||r.bad.length)out.push(`${w} ${path} débordement ${r.o} ${r.bad}`)
  }
}))
console.log(out.join('\n')||`Aucune anomalie : ${pages.length} pages, ${widths.length} largeurs.`); await b.close()
process.exit(out.length?1:0)
