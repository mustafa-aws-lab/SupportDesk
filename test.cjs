const assert=require('node:assert/strict')
const vm=require('node:vm')
const source=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
let saved,data,blocked=false
const elements={}
const field={setCustomValidity(){blocked=true},reportValidity(){}}
const get=s=>elements[s]??={value:'',insertAdjacentHTML(){},showModal(){},close(){},elements:{note:field},querySelector:get}
const context=()=>vm.createContext({structuredClone,document:{querySelector:get},FormData:class{constructor(){return Object.entries(data)}},localStorage:{getItem:()=>saved??null,setItem:(k,v)=>saved=v}})
const submit=values=>{data=values;return get('#editor').onsubmit({preventDefault(){}})}
const open=()=>get('#list').onclick({target:{closest:()=>({dataset:{id:'1049'}})}})
const check=index=>get('#checks').onclick({target:{dataset:{index}}})
async function test(){
 const ctx=context()
 await vm.runInContext(source,ctx)
 assert.equal(get('#count').textContent,'8 of 8 tickets')
 get('#lab').onclick()
 check(4)
 assert.match(get('#output').textContent,/Before changing/)
 const closure={status:'Resolved',priority:'High',note:'Corrected lab DNS',verify:'Test page loaded'}
 await submit(closure)
 assert.match(get('#feedback').textContent,/portal test/)
 for(const i of [0,1,2,3,4,5])check(i)
 await submit({...closure,verify:''})
 assert.match(get('#feedback').textContent,/verification/)
 await submit(closure)
 const exported=vm.runInContext('report(tickets[0])',ctx)
 for(const s of ['200 OK','Corrected lab DNS','Sample entry','Practice entry','Test page loaded'])assert.ok(exported.includes(s))
 get('#create').onclick()
 await submit({title:'<test>',user:'Lab',category:'Linux',priority:'High',note:'Unable to print'})
 assert.ok(get('#list').innerHTML.includes('&lt;test&gt;'))
 open()
 await submit({status:'In progress',priority:'Normal',note:'Checking queue'})
 open()
 await submit({status:'Resolved',priority:'Normal',note:'  '})
 assert.ok(blocked)
 assert.equal(JSON.parse(saved)[0].status,'In progress')
 await submit({status:'Resolved',priority:'Normal',note:'Resumed queue',verify:'Printed test page'})
 await vm.runInContext(source,context())
 get('#search').value='#1049'
 get('#search').oninput()
 assert.equal(get('#count').textContent,'1 of 9 tickets')
 assert.equal(JSON.parse(saved)[0].history.length,3)
 open()
 await submit({status:'Open',priority:'High',note:'Issue returned'})
 assert.equal(JSON.parse(saved)[0].status,'Open')
 console.log('Passed: lab gates, export, create, escaping, updates, validation, storage fallback, search and reopen')
}
test().catch(e=>{console.error(e);process.exitCode=1})
