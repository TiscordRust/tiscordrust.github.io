const $ = s => document.querySelector(s)
const org = 'https://github.com/TiscordRust'
const release = org+'/client/releases/latest'
const architecture = org+'/docs/blob/main/NODE_ARCHITECTURE.md'
const escapeText = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const icons = {
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  server:'<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h2M7 17.5h2"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
  globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>'
}
const icon = name => `<svg class="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
let lang, page, docs
const t = (fa,en) => lang==='fa'?fa:en
const url = id => '#/'+lang+'/'+id
const link = (id,label,style='') => `<a class="${style}" href="${url(id)}">${label}</a>`
const guideLinks = () => Object.entries(docs).map(([id,g])=>link(id,escapeText(g.title),page===id?'active':'')).join('')
const brand = '<img width="37" height="37" src="logo.png" alt="">Tiscord'
const cta = (id,label) => link(id,label+icon('arrow'),'btn primary')

function home(){
  return `<section class="hero">
    <div><small><i></i>${t('متن‌باز و قابل میزبانی روی سرور شخصی','Open source · Self-hosted')}</small>
    <h1>${t('صدای خودت،','Your voice.')}<br><em>${t('سرور خودت.','Your server.')}</em></h1>
    <p>${t('با تیسکورد، چت، تماس صوتی و اشتراک صفحه را روی سرور خودت میزبانی کن یا به جمع دوستانت بپیوند.','Bring chat, voice and screen sharing to your own server, or join friends on theirs.')}</p>
    <div class="actions">${link('join',icon('download')+t('دانلود و اتصال','Download & join'),'btn primary')}
    ${link('host',icon('server')+t('ساخت سرور','Host a server'),'btn')}</div></div>
    <img src="server.svg" alt="" width="580" height="460">
  </section>
  <section class="preview">
  <img src="workspace.png" alt="${t('محیط چت و کانال‌های تیسکورد','Tiscord chat and voice channels')}"></section>
  <section class="library"><h2>${t('راهنماها','Guides')}</h2><nav>${guideLinks()}</nav></section>`
}

function host(){
  const questions = [
    [t('چند ماشین داری؟','How many machines?'),t('یکی','One'),t('دو یا بیشتر','Two or more')],
    [t('وب کجا اجرا شود؟','Where should the web app run?'),t('کنار سرور اصلی','On the main server'),t('روی میزبان جدا','Separate host')],
    [t('در چند کشور سرور صوتی می‌خواهی؟','Voice servers in how many countries?'),t('یک کشور','One country'),t('چند کشور','Several countries')]
  ]
  return `<h1>${t('انتخاب روش نصب','Plan your setup')}</h1><form id="finder">${questions.map(([q,...answers],i)=>
    `<fieldset><legend>${q}</legend>${answers.map((a,j)=>`<label><input type="radio" name="q${i}" value="${j}" ${j?'':'checked'}>${a}</label>`).join('')}</fieldset>`).join('')}</form><section id="answer" aria-live="polite"></section>`
}

function recommend(){
  const [many,split,global] = Array.from(new FormData($('#finder')).values(),Number)
  const deploy = org+'/deploy/blob/main/'+t('README.fa.md','README.md')
  const setup = split
    ? t('روی میزبان اصلی Core را بدون وب محلی نصب کن. سپس روی میزبان وب، Web را انتخاب کن و آدرس API را بده. برای این روش دو میزبان لازم داری.','Install Core without local web on the primary host. Choose Web on a second host and enter the API address.')
    : t('با EZ Mode وب، سرور، دیتابیس و LiveKit را روی یک ماشین نصب کن.','Choose EZ Mode for the web app, API, database and LiveKit on one machine.')
  $('#answer').innerHTML = `<h2>${t('پیشنهاد برای شروع','Recommended starting point')}</h2>
  <p>${setup}</p>
  ${global?`<p>${many?t('برای هر منطقهٔ اضافه، حالت Voice را روی میزبان آن منطقه نصب کن و به سرور اصلی وصل کن.','Install Voice on each additional regional host and connect it to Core.'):t('برای منطقهٔ دوم یک میزبان دیگر لازم داری.','A second region requires another host.')}</p>`:''}
  <div class="actions"><a class="btn primary" href="${deploy}">${t('راهنمای نصب','Installation guide')} ↗</a>${global?`<a class="btn" href="${org}/livekit">${t('نصب LiveKit','Install LiveKit')} ↗</a>`:''}</div>`
}

function guide(){
  const g=docs[page]
  return `<h1>${escapeText(g.title)}</h1>
    <p class="meta">${t('مرجع راهنما','Reference')} · <bdi>${page==='join'?'Client v0.4.14':'Server v0.4.16'}</bdi> · ${t('آزمون کامل روی VPS در انتظار اجرا','Fresh VPS test pending')}</p>
    <div class="map" dir="ltr">${escapeText(g.map)}</div>
    ${page==='join'?`<a class="btn primary" href="${release}">${icon('download')}${t('دانلود برای','Download for')} Windows · macOS · Linux</a>`:''}
    ${g.steps.map(({heading,body,code},i)=>`<section><h2><span>${i+1}</span>${escapeText(heading)}</h2>
      <p>${escapeText(body)}</p>${code?`<div class="command"><button>${icon('copy')}${t('کپی','Copy')}</button><pre dir="ltr"><code>${escapeText(code)}</code></pre></div>`:''}</section>`).join('')}
    ${page==='voice'?`<a href="${architecture}#backend-registry">Backend registry ↗</a> · <a href="${architecture}#room-policy">Room policy ↗</a>`:''}
    <hr>${cta(page==='install'?'care':'host',page==='install'?docs.care.title:t('انتخاب روش نصب','Plan your setup'))}`
}

function render(){
  const [,locale,id] = location.hash.split('/')
  lang = ['fa','en'].includes(locale)?locale:(navigator.language.startsWith('fa')?'fa':'en')
  docs=guides[lang]
  page = id==='host'||Object.hasOwn(docs,id)?id:'home'
  document.documentElement.lang=lang
  document.documentElement.dir=t('rtl','ltr')
  document.title=(docs[page]?.title || (page==='host'?t('ساخت سرور','Host a server'):t('گفت‌وگو روی سرور خودت','Your voice. Your server.')))+' · Tiscord'
  $('header').innerHTML=`<nav>${link('home',brand,'brand')}
    ${link('join',t('دانلود','Download'),'wide')}${link('host',t('میزبانی','Self-host'),'wide')}
    <a class="wide" href="${org}">GitHub ↗</a>
    <button id="search" aria-label="${t('جست‌وجو','Search')}">${icon('search')}<span>${t('جست‌وجوی راهنما','Search guides')}</span><kbd>Ctrl K</kbd></button>
    <a class="locale" href="#/${t('en','fa')}/${page}">${icon('globe')}${t('EN','فارسی')}</a></nav>`
  $('main').innerHTML=page==='home'?home():`<div class="layout"><aside>${link('host',t('انتخاب روش نصب','Plan your setup'),page==='host'?'active':'')}${guideLinks()}</aside><article>${page==='host'?host():guide()}</article></div>`
  $('footer').innerHTML=link('home',brand,'brand')+`<a href="${org}/docs">Docs ↗</a><a href="${org}">GitHub ↗</a>`
  if(page==='host'){recommend(); $('#finder').onchange=recommend}
  $('#search').onclick=search
  $('dialog').close()
  window.scrollTo(0,0)
}

function search(){
  const field=$('dialog input')
  field.placeholder=t('جست‌وجو در آموزش‌ها…','Search guides…')
  field.value=''
  field.oninput=()=>{
    const normalize=s=>s.toLowerCase().replaceAll('ي','ی').replaceAll('ك','ک').replace(/[\s\u200c]/g,'')
    $('#results').innerHTML=Object.entries(docs).filter(([,g])=>normalize([g.title,...g.steps.flatMap(s=>[s.heading,s.body,s.code])].join(' ')).includes(normalize(field.value)))
      .map(([id,g])=>link(id,escapeText(g.title)+icon('arrow'))).join('') || t('نتیجه‌ای پیدا نشد','No matching guides')
  }
  field.oninput()
  $('dialog').showModal()
  field.focus()
}
$('#results').onclick=()=>$('dialog').close()
$('dialog form').onsubmit=e=>{
  if(e.submitter || !$('#results a'))return
  e.preventDefault()
  $('#results a').click()
}
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
})
$('main').onclick=async e=>{
  const button=e.target.closest('.command button')
  if(!button)return
  const code=button.nextElementSibling
  try {
    await navigator.clipboard.writeText(code.textContent)
    button.textContent=t('کپی شد','Copied')
  }catch{
    window.getSelection().selectAllChildren(code)
    button.textContent=t('دستی کپی کن','Copy manually')
  }
  setTimeout(()=>button.innerHTML=icon('copy')+t('کپی','Copy'),1800)
}
window.onhashchange=render
render()
