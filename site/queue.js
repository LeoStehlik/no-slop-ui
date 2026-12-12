const icons = {
  stack:'M4 5h16v14H4z M4 10h16 M9 10v9',
  stop:'M5 5l14 14 M12 2a10 10 0 1 0 .01 0',
  user:'M12 3a4 4 0 1 0 .01 0 M4 21v-2a8 6 0 0 1 16 0v2',
  layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  window:'M3 4h18v16H3z M3 9h18 M6 6.5h.3 M9 6.5h.3',
  phone:'M6 3h12v18H6z M11 18h2',
  clock:'M12 2a10 10 0 1 0 .01 0 M12 6v6l4 2',
  search:'M10 3a7 7 0 1 0 .01 0 M16 16l5 5',
  check:'M5 12l5 5L20 6',
  progress:'M12 3a9 9 0 1 0 9 9 M12 7v5l4 2'
}
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" width="18" height="18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'
}
document.querySelectorAll('[data-i]').forEach(i => {i.innerHTML=icon(i.dataset.i)})
const tasks = [
  ['Search ranking','Web','In review','Alex Kim','1h','Review the new ranking weights with the search team.'],
  ['Offline sync','Mobile','Ready','Tara Wu','2h','Ready for the next mobile release window.'],
  ['Invoice export','Web','In review','Lena Park','4h','Check how long company names wrap in the PDF.'],
  ['Session timeout','Platform','Ready','Tom Ellis','6h','Security approved the updated timeout.'],
  ['Audit log export','Platform','Blocked','Maya Chen','3d','Security needs a sample export with customer emails removed.'],
  ['Image caching','Mobile','In review','Alex Kim','1d','Check offline thumbnails on a fresh install.'],
  ['Access requests','Web','Ready','Lena Park','1d','Workspace owners approved the updated flow.'],
  ['Report scheduling','Platform','In review','Tom Ellis','2d','Check recurring reports at the daylight saving change.']
].map(([title,project,status,owner,age,note],i)=>({title,project,status,owner,age,note,id:428-i}))
const before = document.body.classList.contains('before')
const other = document.querySelector('#other')
other.href = before ? 'queue.html' : 'queue.html?before'
other.textContent = before ? 'View after' : 'View before'
const search = document.querySelector('input')
const items = document.querySelector('#items')
const detail = document.querySelector('#detail')
let selected = before ? tasks[0] : tasks[4]
let filter = 'All'
function avatar(person) {
  return '<span class="avatar '+person.split(' ')[0]+'">'+person.split(' ').map(s=>s[0]).join('')+'</span>'
}
function status(s) {
  const name = s==='Blocked' ? 'stop' : s==='Ready' ? 'check' : 'progress'
  return '<span class="status '+name+'">'+icon(name)+s+'</span>'
}
function render() {
  const shown = tasks.filter(t => (filter==='All' || filter===t.status || filter===t.project ||
    (filter==='Mine' && t.owner==='Alex Kim')) &&
    [t.title,t.owner,t.project,String(t.id)].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))
  if (!shown.includes(selected)) selected=shown[0]
  items.replaceChildren()
  for(const t of shown) {
    const row=document.createElement('button')
    row.className='row'
    row.setAttribute('aria-pressed',String(selected===t))
    row.innerHTML='<span class="title">'+t.title+'<small>'+t.project+' · REL-'+t.id+'</small></span>'+
      status(t.status)+'<span class="owner">'+avatar(t.owner)+t.owner+'</span><span class="age">'+t.age+'</span>'
    row.onclick=()=>{
      selected=t
      render()
      items.querySelector('[aria-pressed=true]').focus({preventScroll:true})
      if(before || innerWidth<1000) detail.scrollIntoView({block:'nearest'})
    }
    items.append(row)
  }
  if(!shown.length) {
    items.innerHTML='<p class="empty">No matching releases. <button>Clear filters</button></p>'
    items.querySelector('button').onclick=()=>{setFilter('All');search.focus()}
  }
  document.querySelector('#count').textContent=shown.length+' of 8 releases'
  detail.hidden=!selected
  if(!selected) {detail.replaceChildren();return}
  const t=selected
  const heading=t.status==='Blocked' ? 'Why it’s blocked' : t.status==='Ready' ? 'Release note' : 'Next step'
  detail.innerHTML='<div class="meta">'+t.project+' / REL-'+t.id+'</div><h2>'+t.title+'</h2>'+status(t.status)+
    '<div class="assigned">Owner <span>'+avatar(t.owner)+t.owner+'</span></div><h3>'+heading+'</h3><p>'+t.note+
    '</p><h3>Release checks</h3><div class="step">'+icon('check')+'Build passed</div><div class="step">'+
    icon('check')+'Tests passed</div><div class="step '+(t.status==='Ready'?'':'waiting')+'">'+
    icon(t.status==='Ready'?'check':'clock')+(t.status==='Ready'?'Review approved':'Awaiting approval')+'</div>'
}
function setFilter(next){
  filter=next
  search.value=''
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)))
  render()
}
document.querySelectorAll('[data-filter]').forEach(b=>{b.onclick=()=>setFilter(b.dataset.filter)})
search.addEventListener('input',render)
render()
