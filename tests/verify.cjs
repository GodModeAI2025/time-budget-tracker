// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='renderProjects,saveData,get state(){return state},split,timerAction,elapsedMs,worker'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"get_budget_status": ["projects", "entries"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 await p.setViewportSize({width:320,height:840})
 await click('[data-view=projects]')
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 const boundary=await page()
 await boundary.click('[data-view=projects]')
 const labels=await boundary.evaluate(()=>{
   const {state,renderProjects}=testApi,project=state.projects[0];project.budgetHours=10
   return [0,479,480,600,601].map(minutes=>{
     state.entries=[{minutes,projectId:project.id}];renderProjects()
     return document.querySelector('#projectsGrid .proj-card').innerText
   })
 })
 for(const [i,pattern] of [/Im Budget/,/Im Budget/,/Warnung/,/Budget erreicht/,/überschritten[\s\S]*100,17/].entries())assert.match(labels[i],pattern)
 for(const name of await boundary.evaluate(()=>testApi.state.projects.map(p=>p.name)))assert.equal(await boundary.getByRole('button',{name:'Projekt bearbeiten · '+name,exact:true}).count(),1)
 await boundary.context().close()
 await click('[data-view=timesheet]')
 await p.setViewportSize({width:1280,height:840})
 const q=await page('',p.context())
 await click('#btnTimerToggle')
 await q.waitForFunction(()=>testApi.state.timer.running)
 await p.reload();await p.waitForFunction(()=>testApi.state.timer.running)
 assert.equal(await p.evaluate(()=>!!testApi.worker),true)
 await click('#btnTimerToggle');await q.waitForFunction(()=>!testApi.state.timer.running)
 for(const tab of [q,p])assert.match(await tab.innerText('#btnTimerToggle'),/Fortsetzen/)
 const paused=await q.evaluate(()=>testApi.state.timer.accumulatedMs)
 await q.reload();await q.waitForFunction(()=>document.querySelector('#btnTimerToggle').innerText.includes('Fortsetzen'))
 assert.equal(await q.evaluate(()=>testApi.state.timer.accumulatedMs),paused)
 await q.click('#btnTimerToggle');await p.waitForFunction(()=>testApi.state.timer.running)
 await p.waitForTimeout(200);await click('#btnTimerToggle');await q.waitForFunction(()=>!testApi.state.timer.running)
 assert.ok(await q.evaluate(()=>testApi.state.timer.accumulatedMs)>paused)
 assert.match(await q.innerText('#btnTimerSave'),/Stoppen und buchen/)
 const times=await p.evaluate(async()=>{
   const {split,state,timerAction}=testApi, t=state.timer
   t.running=false;t.parts=split(+new Date(2026,11,20,23,50),+new Date(2026,11,21,0,20))
   const rate=120
   await timerAction('save')
   return [state.entries.slice(-2).map(x=>[x.date,x.minutes]),state.entries.slice(-2).reduce((a,x)=>a+rate*x.minutes/60,0),split(Date.parse('2026-03-29T01:50:00+01:00'),Date.parse('2026-03-29T03:20:00+02:00'))[0].ms]
 })
 assert.deepEqual(times,[[['2026-12-20',10],['2026-12-21',20]],60,1800000])
 await p.reload();await p.waitForFunction(()=>testApi.state.entries.at(-1).minutes===20)
 const left=await page(),right=await page('',left.context())
 for(const [t,name] of [[left,'Team A'],[right,'Team B']]){
   await t.click('[data-view=projects]');await t.click('#btnNewProject')
   await t.fill('#pName',name);await t.fill('#pClient','Test')
 }
 await Promise.all([left,right].map(t=>t.click('#projectForm [type=submit]')))
 for(const t of [left,right]){
   await t.waitForFunction(()=>testApi.state.projects.length===6)
   await t.reload();await t.waitForFunction(()=>testApi.state.projects.length===6)
   await t.click('#btnManualEntry');await t.fill('#eNote',t===left?'A':'B')
 }
 await Promise.all([left,right].map(t=>t.click('#entryForm [type=submit]')))
 for(const t of [left,right]){
   await t.waitForFunction(()=>testApi.state.entries.length===12)
   await t.reload();await t.waitForFunction(()=>testApi.state.entries.length===12)
 }
 await left.context().close()
 const a=await page(),b=await page('',a.context())
 const exportJson=async source=>{
   const promise=source.waitForEvent('download')
   await source.locator('#btnExpJson').evaluate(b=>b.click())
   return JSON.parse(fs.readFileSync(await (await promise).path(),'utf8'))
 }
 const reimport=async data=>{
   const target=await page()
   target.removeAllListeners('dialog');target.on('dialog',d=>d.accept())
   await target.setInputFiles('#fileJsonReplace',{name:'Probe.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
   await target.waitForTimeout(500);await target.reload();await target.waitForTimeout(300)
   return target
 }
 await a.click('[data-view=projects]');await a.click('[data-edit-proj="pr-1"]')
 assert.ok(await a.isDisabled('#btnDelProject'))
 assert.match(await a.innerText('#projectProtection'),/4 Buchungen/)
 const oldRate=await a.evaluate(()=>testApi.state.projects[0].rate)
 await a.fill('#pRate','215');await a.click('#projectForm [type=submit]')
 await b.waitForFunction(()=>testApi.state.projects[0].rate===215)
 assert.equal(await b.evaluate(()=>testApi.state.entries[0].rate),oldRate)
 await b.click('#btnTimerToggle')
 await a.waitForFunction(()=>testApi.state.timer.running)
 await a.click('[data-edit-proj="pr-1"]');assert.match(await a.innerText('#projectProtection'),/Timer/)
 const data=await exportJson(b),restored=await reimport(data)
 assert.ok(await restored.evaluate(()=>testApi.state.timer.running&&testApi.state.projects[0].rate===215))
 await restored.context().close()
 data.projects.shift();for(const e of data.entries)delete e.rate
 const orphan=await reimport(data)
 assert.equal(await orphan.evaluate(()=>testApi.state.entries.filter(e=>e.projectId==='pr-1').length),4)
 assert.match(await orphan.textContent('#repTable'),/Wiederhergestellt.*Satz fehlt/s)
 await orphan.click('[data-view=projects]');await orphan.click('[data-edit-proj="pr-1"]')
 await orphan.fill('#pName','Archiv');await orphan.fill('#pRate','105');await orphan.click('#projectForm [type=submit]')
 await orphan.click('[data-view=reports]');await orphan.selectOption('#repProject','pr-1')
 await orphan.getByRole('region',{name:/Stundenzettel, horizontal/}).focus()
 assert.ok(await orphan.evaluate(()=>document.activeElement.contains(document.querySelector('#repTable'))))
 await orphan.emulateMedia({media:'print'})
 assert.match(await orphan.textContent('#repTable'),/Archiv/)
 assert.equal(await orphan.locator('#repTable tbody tr').count(),5)
 assert.ok((await exportJson(orphan)).entries.filter(x=>x.projectId==='pr-1').every(x=>x.rate===105))
 await orphan.context().close();await a.context().close()
 // Testdoubles for both storage backends, scoped to this temporary page.
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.saveData(testApi.state)
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
