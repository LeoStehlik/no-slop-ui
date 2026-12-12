const byId = id => document.getElementById(id)
if (location.protocol === 'https:' || location.protocol === 'http:') {
  fetch('/stars.json').then(response=>{
    if (!response.ok) throw new Error('Count unavailable')
    return response.json()
  }).then(({stars,checked})=>{
    const age = Date.now()/1000 - checked
    if (!Number.isSafeInteger(stars) || stars < 0 || !Number.isSafeInteger(checked) || age < -300 || age > 86400) return
    const label = stars.toLocaleString('en') + (stars===1 ? ' GitHub star' : ' GitHub stars')
    const count = byId('stars')
    count.textContent = stars.toLocaleString('en', {notation:stars>9999?'compact':'standard'})
    count.title = label
    count.closest('a').setAttribute('aria-label','Star No Slop UI on GitHub, ' + label)
    count.hidden = false
  }).catch(()=>{}) // A static copy or a failed refresh still has the GitHub link.
}

if (byId('releaseDemo')) {
  function showSize(width) {
    byId('stage').className = width === '390' ? 'stage phone' : 'stage desktop'
    for (const [id,side] of [['first','before'],['last','after']]) {
      const img = byId(id)
      img.width = Number(width)
      img.height = width === '390' ? 820 : 800
      img.src = '/' + side + '-' + width + '.png'
      img.removeAttribute('srcset')
    }
    document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.size===width)))
  }
  const split = byId('split')
  function compare(value) {
    split.value = value
    split.setAttribute('aria-valuetext',value+'% before, '+(100-value)+'% after')
    byId('stage').style.setProperty('--pct',value+'%')
    byId('divider').hidden = value==='0' || value==='100'
    const mode = byId('divider').hidden ? value : '39'
    document.querySelectorAll('[data-show]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.show===mode)))
  }
  split.addEventListener('input',()=>compare(split.value))
  document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>compare(b.dataset.show))
  document.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>showSize(b.dataset.size))
  const narrow = matchMedia('(max-width: 660px)')
  const sizeForScreen = () => showSize(narrow.matches ? '390' : '1280')
  narrow.addEventListener('change',sizeForScreen)
  sizeForScreen()
  compare(split.value)
  byId('switches').hidden = false
  split.hidden = false
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = button.dataset.copy === 'link' && location.protocol === 'file:'
  const label = button.querySelector('span') || button
  const original = label.textContent
  let timer
  button.addEventListener('click',async () => {
    const target = button.dataset.copy
    const text = target === 'link' ? document.querySelector('link[rel=canonical]').href : byId(target).textContent.trim()
    try {
      await navigator.clipboard.writeText(text)
      label.textContent = 'Copied'
      button.classList.add('done')
      clearTimeout(timer)
      timer = setTimeout(() => { label.textContent = original; button.classList.remove('done') },1800)
    } catch { window.prompt('Copy this text',text) }
  })
}
