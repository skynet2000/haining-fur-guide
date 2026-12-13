const $ = id => document.getElementById(id)
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const link = ([label, href]) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const sheet = $('sheet')

let method = '整皮'
const types = {
  local:'海宁走访', summer:'8月反季', brand:'品牌价', rabbit:'档口个例', vest:'海宁个例',
  sheep:'网友样本', retail:'合并参考', news:'外地店价', fox:'1月报道', sableMid:'11月网价'
}

function showPage() {
  const tabs = [...document.querySelectorAll('nav a')]
  const selected = tabs.find(a => a.hash === location.hash) || tabs[0]
  sheet.close()
  for (const tab of tabs) {
    const active = tab === selected
    $(tab.hash.slice(1)).hidden = !active
    if (active) tab.setAttribute('aria-current', 'page')
    else tab.removeAttribute('aria-current')
  }
  const byMake = location.hash === '#craft'
  $('crafts').hidden = !byMake
  document.querySelector('.cover').hidden = byMake
  for (const a of document.querySelectorAll('.modes a')) {
    a.classList.toggle('active', byMake === (a.hash === '#craft'))
  }
  if (location.hash === '#sable' || byMake) {
    $('search').value = ''
    $('budget').value = '0'
    method = '整皮'
  }
  renderCatalog()
  window.scrollTo(0, 0)
  if (location.hash === '#sable') showItem(guide[0])
}

function renderMethods() {
  const groups = [
    ['用料范围', ['整皮','局部拼','拼皮','毛领']],
    ['排列与缝制', ['排皮','抽刀','夹革','车条','编织']],
    ['材料结构', ['皮毛一体','人造毛']]
  ]
  $('method-list').innerHTML = groups.map(([title,names])=>`
    <div><b>${title}</b><div>${names.map(n=>`
      <button data-method="${n}" aria-pressed="${method===n}">${n}</button>`).join('')}</div></div>`).join('')
  const [title, definition, ask] = methods[method]
  $('method-info').innerHTML = `<h3>${method} · ${title}</h3><p>${definition}</p><p><b>问店主</b> “${ask}”</p>`
}

function swatch(n) {
  return `<span class="swatch" aria-hidden="true" style="background-position:${n%3*50}% ${Math.floor(n/3)*50}%"></span>`
}

function priceRow([name, cost, ref, tags, suffix=''], withLinks=false) {
  const amount = [].concat(cost).map(n=>n.toLocaleString('zh-CN')).join('–')
  const source = types[ref] || '网店标价'
  const badge = withLinks
    ? `<a href="${(sources[ref] || listings[ref])[1]}" target="_blank" rel="noopener noreferrer" aria-label="${name}的价格出处">${source} ↗</a>`
    : source
  return `<span class="price-line">
    <span>${name}</span>
    <span class="source ${ref === 'local' ? 'local' : ''}">${badge}</span>
    <span class="amount"><small>¥</small>${amount}${suffix ? `<small> ${suffix}</small>` : ''}</span>
  </span>`
}

function inBudget([,cost,,,suffix], budget) {
  if (budget === '0') return true
  const [low, high=low] = [].concat(cost)
  const limit = parseInt(budget, 10)
  if (budget.endsWith('+')) return high >= limit
  return suffix === '多' || suffix === '以上' ? low < limit : low <= limit
}

function renderCatalog() {
  const byMake = !$('crafts').hidden
  if (byMake) renderMethods()
  const raw = $('search').value.trim()
  const input = raw.replace(/整貂/g,'整皮').replace(/碎拼|块拼|碎貂|拼接貂/g,'拼皮').replace(/穿刀|串刀/g,'抽刀').replace(/间革|隔条/g,'夹革')
  const budget = $('budget').value
  $('filter-title').textContent = $('budget').selectedOptions[0].text
  $('budget').parentElement.classList.toggle('filtered',budget!=='0')
  let total = 0
  const filtered = byMake || input || budget !== '0'
  $('catalog').innerHTML = guide.map((item,i)=>{
    if (raw.includes('整貂') && !item.name.includes('貂')) return ''
    if (raw === '紫貂' && item.name !== '紫貂') return ''
    const names = [item.name, ...item.aliases.split(' ')].sort((a,b)=>b.length-a.length)
    const term = names.find(s=>input.includes(s))
    const query = (term ? input.replace(term,'') : input).trim()
    const rows = item.prices.filter(row=>{
      const [label,,,tags=''] = row
      const text = [item.name, item.aliases, label, tags].join(' ')
      return (!byMake || tags.split(' ').includes(method)) &&
        inBudget(row,budget) && query.split(/\s+/).every(word=>text.includes(word))
    })
    if (!rows.length) return ''
    total += rows.length
    const n = filtered ? rows.length : 3
    return `<button class="card" data-index="${i}">
      <span class="card-head">${swatch(item.swatch)}
        <span class="copy"><span class="card-title"><b>${item.name}</b></span><span class="summary">${item.summary}</span></span>
        ${icon('next')}
      </span>
      ${rows.slice(0,n).map(row=>priceRow(row)).join('')}
      ${rows.length>n ? `<span class="more">查看全部 ${rows.length} 条价格和问法 ${icon('arrow')}</span>` : ''}
    </button>`
  }).join('')
  $('empty').hidden = total>0
  $('empty').querySelector('p').textContent = (byMake && method==='局部拼') || /局部拼|身整袖拼|半整皮/.test(raw)
    ? '没有可靠的局部拼单独报价。请同店拿一件相同衣长的整皮款，对比袖底和侧腰，再问差价。'
    : '没有符合条件的样本。试试换个词、做法或预算。'
  $('result').hidden = !total || !filtered
  $('result').textContent = `符合条件的价格 ${total} 条` + (budget==='0' ? '' : ' · 含部分符合的价格区间')
}

function openSheet(title, html) {
  $('sheet-title').textContent = title
  $('inside').innerHTML = html
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
  $('dismiss').focus({preventScroll: true})
}

function showItem(item) {
  const sable = item.name === '紫貂'
  const mink = item.name === '水貂'
  const notes = sable ? `
    <div class="contrast">
      <h3>听到「紫」字，先问衣身</h3>
      <p><b>紫貂</b>　要确认前后衣身和袖子是否均为紫貂毛皮。</p>
      <p><b>紫貂领</b>　只指领口。下例的衣身用水貂，不能照整件紫貂比价。</p>
      <p><b>紫标水貂</b>　紫标指分级，毛种仍是水貂。</p>
      ${guide.find(g=>g.name==='水貂').prices.filter(row=>['sableTrim','minkLabel'].includes(row[2])).map(row=>priceRow(row,true)).join('')}
    </div>` : ''
  const recent = item.prices.filter(row=>row[2]!=='summer')
  const summer = item.prices.filter(row=>row[2]==='summer')
  openSheet(item.name, `
    <div class="detail">${swatch(item.swatch)}
      <div><strong>${item.summary}</strong><p>点价格旁的来源可看原文</p></div>
    </div>
    <div class="reading">
      <h3>${sable ? '紫貂衣身 · 品牌与单款' : '各款单件价'}</h3>
      ${recent.map(row=>priceRow(row,true)).join('')}
      ${mink ? `<h3>海宁 8 月 · 反季样本</h3>
      <p class="fine">以下是夏季分享价，冬季店价请另问。</p>
      ${summer.map(row=>priceRow(row,true)).join('')}` : ''}
      <p>${item.context}</p>
      ${notes}
      <h3>试穿时看什么？</h3><p>${item.tip}</p>
      <h3>直接问店主</h3><blockquote>“${item.ask}”</blockquote>
      <button class="primary" data-open="notebook">${icon('note')}记下这件的报价</button>
      <p class="fine">网店标价按商品标题列示，未验证毛种、做工或实际成交价。毛料图为 AI 示意，不能用于鉴定。</p>
    </div>`)
  sheet.querySelector('[data-open]').dataset.item = item.name
}

const recordsKey = 'haining-guide:quotes'
let records = []
try { records = JSON.parse(localStorage.getItem(recordsKey)) || [] } catch {}
function updateCount() {
  $('count').textContent = records.length || ''
}

function renderQuotes() {
  updateCount()
  $('records').replaceChildren()
  records.forEach(({shop, item, price}, index) => {
    const row = document.createElement('div')
    row.className = 'record'
    row.innerHTML = '<div><b></b><p></p></div><strong></strong><button class="quiet">删除</button>'
    row.querySelector('b').textContent = shop
    row.querySelector('p').textContent = item
    row.querySelector('strong').textContent = '¥' + Number(price).toLocaleString('zh-CN')
    row.querySelector('button').onclick = () => {
      if (confirm('删除这条报价？')) {
        records.splice(index, 1)
        saveQuotes()
      }
    }
    $('records').append(row)
  })
}

function saveQuotes() {
  try { localStorage.setItem(recordsKey, JSON.stringify(records)) }
  catch { $('privacy').textContent = '当前浏览器无法保存，离开前请截图。' }
  renderQuotes()
}

function showNotebook(prefill) {
  const form = $('quote-form')
  const item = form.elements.namedItem('item')
  item.value = prefill || ''
  renderQuotes()
  form.onsubmit = e => {
    e.preventDefault()
    const {shop, price} = form.elements
    if (!shop.value.trim()) return shop.focus()
    if (!item.value.trim()) return item.focus()
    records.unshift({shop: shop.value.trim(), item: item.value.trim(), price: price.value})
    form.reset()
    document.activeElement.blur()
    saveQuotes()
    $('records').firstElementChild.scrollIntoView({block: 'nearest'})
  }
}

function chooseCut(button) {
  for (const cut of $('cuts').children) cut.setAttribute('aria-pressed', cut === button)
  $('cut-say').textContent = button.dataset.say
  $('cut-fit').textContent = button.dataset.fit
  $('short-note').dataset.item = '短款水貂 · ' + button.querySelector('b').textContent
}

chooseCut($('cuts').firstElementChild)
$('short-rows').innerHTML = guide.find(g => g.name === '水貂').prices
  .filter(([label,,ref,tags='']) => ref === 'summer' && (label + tags).includes('短款'))
  .map(row => priceRow(row)).join('')

$('quotes').dataset.open = 'notebook'
document.addEventListener('click', e => {
  const button = e.target.closest('button')
  if (button?.dataset.say) chooseCut(button)
  if (button?.dataset.method) {
    method = button.dataset.method
    renderCatalog()
    $('method-list').querySelector('[aria-pressed=true]').focus({preventScroll: true})
  }
  if (button?.hasAttribute('data-index')) showItem(guide[button.dataset.index])
  if (button?.dataset.open) {
    const template = $(button.dataset.open)
    openSheet(template.dataset.title, template.innerHTML)
    if (template.id === 'about') $('sources').innerHTML = Object.values(sources).map(link).join('')
    if (template.id === 'notebook') showNotebook(button.dataset.item)
  }
  const a = e.target.closest('a')
  if (a && a.getAttribute('href') === location.hash) {
    e.preventDefault()
    showPage()
  }
})
$('dismiss').onclick = () => sheet.close()
sheet.onclick = e => {
  if (e.target !== sheet) return
  const r = sheet.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close()
}
$('search').oninput = $('budget').onchange = renderCatalog
$('reset').onclick = () => {
  $('budget').value = '0'
  $('search').value = ''
  if (location.hash === '#craft') location.hash = 'prices'
  else renderCatalog()
}

const checks = [...document.querySelectorAll('#check input')]
function tally() {
  const done = checks.filter(box => box.checked).length
  $('done').textContent = `${done} / ${checks.length}`
  $('restart').disabled = done === 0
}
$('check').onchange = tally
$('restart').onclick = () => {
  checks.forEach(box => { box.checked = false })
  tally()
}
addEventListener('hashchange', showPage)
showPage()
updateCount()
tally()

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => { $('offline').textContent = '手册已可离线查看' })
    .catch(() => { $('offline').textContent = '暂未离线保存' })
}
