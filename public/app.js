const $ = s => document.querySelector(s)
const org = 'https://github.com/TiscordRust'
const release = org+'/client/releases/latest'
const source = org+'/docs/blob/main/site/'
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
  <section class="paths"><h2>${t('کدام نصب مناسب توست؟','Where will you host Tiscord?')}</h2>
  <nav>${[
    ['install','01',t('یک ماشین','One machine'),t('وب، چت و تماس با یک فرمان','Start chat, web and calls with one command.')],
    ['split','02',t('وب مستقل','Separate web'),t('وب روی دامنهٔ جدا، با همان حساب‌ها','Serve the app on its own domain and keep one database.')],
    ['voice','03',t('چند کشور','Multiple regions'),t('انتخاب مقصد تماس برای هر کانال','Choose where each channel sends audio and video.')]
  ].map(([id,n,title,desc])=>link(id,`<bdi>${n} ${icon('arrow')}</bdi><strong>${title}</strong><span>${desc}</span>`)).join('')}</nav></section>
  <section class="library"><h2>${t('راهنماها','Guides')}</h2><nav>${guideLinks()}</nav></section>`
}

function host(){
  const questions = [
    [t('چند ماشین داری؟','How many machines?'),t('یکی','One'),t('دو یا بیشتر','Two or more')],
    [t('وب کجا اجرا شود؟','Where should the web app run?'),t('کنار سرور اصلی','On the main server'),t('روی میزبان جدا','Separate host')],
    [t('در چند کشور نود مدیا می‌خواهی؟','Media nodes in how many countries?'),t('یک کشور','One country'),t('چند کشور','Several countries')]
  ]
  return `<h1>${t('انتخاب روش نصب','Plan your setup')}</h1><form id="finder">${questions.map(([q,...answers],i)=>
    `<fieldset><legend>${q}</legend>${answers.map((a,j)=>`<label><input type="radio" name="q${i}" value="${j}" ${j?'':'checked'}>${a}</label>`).join('')}</fieldset>`).join('')}</form><section id="answer" aria-live="polite"></section>`
}

function recommend(){
  const [many,split,global] = Array.from(new FormData($('#finder')).values(),Number)
  const target=split?'split':many?'external':'install'
  const setup=split
    ? t('ابتدا Core را با وب محلی خاموش نصب کن. سپس روی میزبان دوم Web را انتخاب کن.','Install Core with local web disabled, then choose Web on a second machine.')
    : many ? t('وب و Core را روی ماشین اول و LiveKit را روی ماشین دوم نصب کن.','Run web and Core on the first machine, then install LiveKit on the second.')
    : t('با EZ Mode وب، سرور اصلی و مدیا را روی یک ماشین اجرا کن.','Choose EZ Mode to run web, Core and media on one machine.')
  const extra=global?t('برای هر کشور اضافه یک نود مدیا ثبت کن و کانال را به آن وصل کن.','Register a media node for each additional country and assign channels to it.'):''
  const warning=!many&&(global||split)?t('با یک ماشین از نصب آسان شروع کن. برای این ترکیب به میزبان اضافی نیاز داری.','Start with EZ Mode on one machine. This layout requires additional hosts.'):''
  $('#answer').innerHTML = `<h2>${t('مسیر نصب','Installation path')}</h2>
  <div class="topology" dir="ltr"><b>${split?'Web → Core':many?'Web + Core':'EZ Mode'}</b><span>+</span><b>${global?'LiveKit × 2+':'LiveKit'}</b></div>
  ${warning?'<p class="warning">'+warning+'</p>':''}
  <p>${setup} ${extra}</p><div class="actions">${cta(target,docs[target].title)}${global?link('voice',docs.voice.title,'btn'):''}</div>`
}

function illustration(i){
  const shot={
    join:{1:['workspace',t('کانال‌های گفتگو و تماس','Text and voice channels')],2:['settings-voice-audio',t('انتخاب ورودی و خروجی صدا','Voice input and output settings')]},
    install:{3:['superadmin-overview',t('نمای کلی پنل مالک','Owner dashboard')]},
    music:{2:['music-console',t('اتصال موفق ربات آزمایشی به یک انجمن','Test bot connected to one community')]},
    move:{1:['channel-routing',t('اختصاص یک کانال آزمایشی','A trial channel assignment')]},
    voice:{2:['media-region',t('مثال فرانکفورت با کلیدهای خالی','Frankfurt example with credentials omitted')],3:['channel-routing',t('کانال Lobby فقط در فرانکفورت','Lobby pinned to Frankfurt')]}
  }[page]?.[i]
  if(!shot)return ''
  const [name,label]=shot
  return `<figure><a href="${name}.png" target="_blank" rel="noopener"><img src="${name}.png" alt="${label}" loading="lazy"></a><figcaption>${label} ↗</figcaption></figure>`
}

function guide(){
  const g=docs[page]
  return `<h1>${escapeText(g.title)}</h1>
    <p class="meta"><a href="${source}${page}.${lang}.md">${t('مرور در گیت‌هاب','Read on GitHub')} ↗</a> · ${g.steps.length} ${t('مرحله','steps')}</p>
    <div class="map" dir="ltr">${escapeText(g.map)}</div>
    ${page==='join'?`<a class="btn primary" href="${release}">${icon('download')}${t('دانلود برای','Download for')} Windows · macOS · Linux</a>`:''}
    ${g.steps.map(({heading,body,code},i)=>`<section><h2><span>${i+1}</span>${escapeText(heading)}</h2>
      <p>${escapeText(body)}</p>${code?`<div class="command"><button>${icon('copy')}${t('کپی','Copy')}</button><pre dir="ltr"><code>${escapeText(code)}</code></pre></div>`:''}${illustration(i)}</section>`).join('')}
    <details class="tested"><summary>${t('نسخه‌ها و دامنهٔ آزمایش','Versions and verification')}</summary>
    <p>${t('نسخه‌های مبنا برای این راهنما','Guide baseline')}</p>
    <div class="versions" dir="ltr">${[['client','fb75ea552d4e19ef8c24afb24ffe46d4d31f8fe9'],['server','b6b49662245a2602de116270da4dcf6e971cc628'],['media-node','cb003c4493b6e2c10c925a7a90ec9f6e83d8535a'],['deploy','fbe0c7c9ffc4c2675ea32bf82f6ed0911a0fe2f0']].map(([repo,sha])=>`<a href="${org}/${repo}/commit/${sha}">${repo} · ${sha.slice(0,7)}</a>`).join('')}</div>
    <p>${t('شش ترکیب نصب با Compose و نصب آسان در Docker بررسی شدند. تماس و قطع یک نود با دو LiveKit محلی و چهار مرورگر آزمایش شد. نصب تازه روی VPS عمومی و تماس بین دو کشور هنوز تأیید نشده است.','Six Compose layouts and an EZ Docker stack were checked. Four browser sessions tested calls and loss of one of two local LiveKit nodes. A fresh public VPS and cross-country calls remain unverified.')}</p>
    <a href="${org}/deploy/actions/runs/50655180731">${t('گزارش تست نصب','Deployment test report')} ↗</a></details>
    <hr><div class="actions">${({join:['host'],install:['voice','care'],voice:['move','join'],split:['external','voice'],external:['voice','care'],move:['split','care'],care:['host'],music:['join']})[page].map(id=>link(id,docs[id]?.title||t('انتخاب روش نصب','Plan your setup'),'btn')).join('')}</div>`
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
