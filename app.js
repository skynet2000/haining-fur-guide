const $ = id => document.getElementById(id)
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const link = ([label, href]) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const sheet = $('sheet')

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
  window.scrollTo(0, 0)
}

function priceTag(item) {
  const prefix = /^\d/.test(item.price) ? '<small>¥</small>' : ''
  return `<span class="amount">${prefix}${item.price.replace(/ (多|以上)$/, ' <small>$1</small>')}</span>`
}

function swatch(n) {
  return `<span class="swatch" aria-hidden="true" style="background-position:${n % 3 * 50}% ${Math.floor(n / 3) * 50}%"></span>`
}

function renderCatalog() {
  const input = $('search').value.trim()
  const budget = $('budget').value
  const filtering = input || budget !== '0'
  const matches = guide.filter(item => {
    const found = (item.name + ' ' + item.aliases).includes(input)
    return found && (budget === '0' || (budget === 'more' ? item.min >= 10000 : item.min <= Number(budget)))
  })
  $('filter-title').textContent = $('budget').selectedOptions[0].text
  $('budget').parentElement.classList.toggle('filtered', budget !== '0')
  $('catalog').innerHTML = matches.map(item => `
    <button class="card" data-index="${guide.indexOf(item)}">
      ${swatch(item.swatch)}
      <span class="copy">
        <span class="card-title"><b>${item.name}</b><span class="source ${item.ref === 'local' ? 'local' : ''}">${item.type}</span></span>
        <span class="summary">${item.summary}</span>
        ${priceTag(item)}
      </span>
      ${icon('next')}
    </button>`).join('')
  $('empty').hidden = !!matches.length
  $('result').hidden = !filtering || !matches.length
  $('result').textContent = `找到 ${matches.length} 款` + (budget === '0' ? '' : ' · 按示例价或区间下限筛选')
}

function openSheet(title, html) {
  $('sheet-title').textContent = title
  $('inside').innerHTML = html
  if (!sheet.open) sheet.showModal()
  sheet.scrollTop = 0
  $('dismiss').focus({preventScroll: true})
}

function showItem(item) {
  openSheet(item.name, `
    <div class="detail">${swatch(item.swatch)}
        <div>${priceTag(item)}<p>${item.type} · 单件外套</p></div>
    </div>
    <div class="reading">
      <h3>这个价格对应哪一款？</h3><p>${item.context}</p>
        ${item.name === '水貂大衣' ? `<details class="glossary"><summary>整貂短款和长款能差多少？</summary><p>仅看 8 月反季样本，同为国产母貂，60–70 厘米短款约 4,400–5,600 元，80–95 厘米款约 6,000–7,500 元。12 月比价请量衣长，再问同等级新款。<br>${link(sources.summer)}</p></details>` : ''}
      <h3>试穿时看什么？</h3><p>${item.tip}</p>
      <h3>直接问店主</h3><blockquote>“${item.ask}”</blockquote>
      <button class="primary" data-open="notebook">${icon('note')}记下这件的报价</button>
      <p class="fine">价格出处 · ${link(sources[item.ref])}<br>毛料图为 AI 示意，不能用于鉴定。</p>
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

$('quotes').dataset.open = 'notebook'
document.addEventListener('click', e => {
  const button = e.target.closest('button')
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
  renderCatalog()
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
renderCatalog()
updateCount()
tally()

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => { $('offline').textContent = '手册已可离线查看' })
    .catch(() => { $('offline').textContent = '暂未离线保存' })
}
