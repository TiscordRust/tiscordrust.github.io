const $ = s => document.querySelector(s)
const org = 'https://github.com/TiscordRust'
const release = org+'/client/releases/latest'
const source = org+'/docs/blob/main/site/'
const escapeText = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const icons = {
  laptop:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M2 20h20"/>',
  terminal:'<rect x="2" y="3" width="20" height="18" rx="3"/><path d="m6 8 4 4-4 4m7 0h5"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  server:'<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h2M7 17.5h2"/>',
  servers:'<rect x="2" y="3" width="9" height="7" rx="2"/><rect x="13" y="3" width="9" height="7" rx="2"/><rect x="7.5" y="14" width="9" height="7" rx="2"/><path d="M6.5 10v2.5A1.5 1.5 0 0 0 8 14h8a1.5 1.5 0 0 0 1.5-1.5V10"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5m-4 0h8"/>',
  radar:'<circle cx="12" cy="12" r="9"/><path d="M12 12 17 7M7.5 16.5a6.5 6.5 0 0 1 0-9"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  window:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  split:'<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/><path d="M10 12h4"/>',
  restart:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5"/>',
  shield:'<path d="M12 3 4 6.5v5.5c0 4.8 3.4 8.2 8 9 4.6-.8 8-4.2 8-9V6.5L12 3z"/><path d="m9 12 2 2 4-4"/>'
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

const wizardState = { step: 0, iran: null, voice: null, web: null, hosts: null, dir: 'next' }

function wizardSteps(){
  const steps = [
    {
      key: 'iran',
      short: t('مکان سرور', 'Location'),
      q: t('سرور اصلی کجاست؟', 'Where is your main server?'),
      hint: t('اگر داخل ایران است، نصاب سریع‌ترین میرور اوبونتو و داکر را خودکار پیدا می‌کند.', 'If it is in Iran, the installer automatically benchmarks the fastest Ubuntu & Docker mirrors.'),
      options: [
        {
          value: 'yes',
          icon: 'bolt',
          badge: t('میرور خودکار', 'Auto mirrors'),
          title: t('داخل ایران', 'Inside Iran'),
          desc: t('انتخاب خودکار بهترین میرور Ubuntu و Docker Hub با TISCORD_IRAN=1', 'Auto-select fastest Ubuntu & Docker Hub mirrors with TISCORD_IRAN=1')
        },
        {
          value: 'no',
          icon: 'globe',
          title: t('خارج از ایران', 'Outside Iran'),
          desc: t('نصب استاندارد مستقیم از مخازن اصلی اوبونتو و داکر هاب', 'Direct standard installation from Ubuntu archives & Docker Hub')
        }
      ]
    },
    {
      key: 'voice',
      short: t('سرورهای صوتی', 'Voice nodes'),
      q: t('چند سرور صوتی (LiveKit) می‌خواهی؟', 'How many voice (LiveKit) servers do you need?'),
      hint: t('برای اکثر تیم‌ها یک سرور صوتی کافی است؛ برای چند کشور یا پینگ پایین‌تر، چند نود انتخاب کن.', 'One voice server fits most communities. Choose multiple nodes to pin channels to different regions.'),
      options: [
        {
          value: 'one',
          icon: 'mic',
          badge: t('ساده‌ترین', 'Simplest'),
          title: t('یک سرور صوتی', 'One voice server'),
          desc: t('تمام تماس‌ها، دوربین و اشتراک صفحه از یک نود می‌گذرند', 'All calls, camera and screen sharing run on one media node')
        },
        {
          value: 'multi',
          icon: 'servers',
          badge: t('چند ریجن', 'Multi-region'),
          title: t('چند سرور صوتی', 'Multiple voice servers'),
          desc: t('نودهای مستقل در چند کشور و اتصال هر کانال به نود نزدیک‌تر', 'Dedicated nodes in several regions with per-channel routing')
        }
      ]
    },
    {
      key: 'web',
      short: t('میزبانی وب', 'Web app'),
      q: t('نسخهٔ وب کجا اجرا شود؟', 'Where should the web app run?'),
      hint: t('می‌توانی وب را کنار API روی همان دامنه نگه داری یا روی یک دامنه/سرور مستقل منتشر کنی.', 'Keep the web app on the main server or host it separately on its own domain with the same accounts.'),
      options: [
        {
          value: 'bundled',
          icon: 'window',
          badge: t('پیشنهادی', 'Recommended'),
          title: t('کنار سرور اصلی', 'On the main server'),
          desc: t('API، دیتابیس و نسخهٔ وب روی یک دامنه و یک ماشین', 'API, database and browser app together on one domain')
        },
        {
          value: 'separate',
          icon: 'split',
          title: t('روی سرور جداگانه', 'Separate web host'),
          desc: t('دامنهٔ وب مستقل (مثلاً app.example.org) متصل به همان API', 'Standalone web domain pointing to the same Core API')
        }
      ]
    }
  ]
  if (wizardState.voice === 'one' && wizardState.web === 'bundled') {
    steps.push({
      key: 'hosts',
      short: t('تعداد سرور', 'Machines'),
      q: t('همه‌چیز روی یک سرور باشد؟', 'Put everything on one machine?'),
      hint: t('اگر یک VPS داری، EZ Mode همه‌چیز را یکجا با یک دستور بالا می‌آورد.', 'With one VPS, EZ Mode sets up chat, web, voice and HTTPS in a single command.'),
      options: [
        {
          value: 'one',
          icon: 'server',
          badge: t('یک فرمان', 'One command'),
          title: t('همه‌چیز روی یک سرور', 'All-in-one (EZ Mode)'),
          desc: t('چت، وب، LiveKit و HTTPS روی همین ماشین', 'Chat, web, LiveKit and HTTPS on a single host')
        },
        {
          value: 'split-voice',
          icon: 'radar',
          title: t('ویس روی سرور جدا', 'Dedicated voice host'),
          desc: t('چت و وب روی سرور اصلی، LiveKit روی یک ماشین دیگر', 'Core and web on host 1, LiveKit on a second machine')
        }
      ]
    })
  }
  return steps
}

function host(){
  return `<div class="wizard-head">
    <h1>${t('انتخاب روش نصب','Plan your setup')}</h1>
    <p>${t('به چند سؤال کوتاه پاسخ بده تا دقیق‌ترین دستور نصب برای سرور تو ساخته شود.','Answer a few quick questions to get the exact install command for your server.')}</p>
  </div>
  <section id="wizard" class="wizard" data-wizard aria-live="polite"></section>`
}

function wizardResult(){
  const inIran = wizardState.iran === 'yes'
  const multi = wizardState.voice === 'multi'
  const separateWeb = wizardState.web === 'separate'
  const splitVoice = !multi && !separateWeb && wizardState.hosts === 'split-voice'
  const isEz = !multi && !separateWeb && !splitVoice
  const iranEnv = inIran ? 'TISCORD_IRAN=1 ' : ''
  const baseUrl = 'https://raw.githubusercontent.com/TiscordRust/deploy/main/install.sh'

  let target, title, summary, nodes, commands, ports
  if (isEz) {
    target = 'install'
    title = t('نصب آسان همه‌کاره (EZ Mode)', 'All-in-one EZ Mode')
    summary = t('وب، API، دیتابیس، LiveKit و HTTPS همگی با یک فرمان روی یک سرور نصب می‌شوند.', 'Web, API, database, LiveKit and HTTPS are all installed together on one host.')
    nodes = [
      { label: 'EZ Mode', sub: t('API + Web + LiveKit', 'API + Web + LiveKit'), tone: 'primary' },
      ...(inIran ? [{ label: t('میرور ایران', 'IR mirrors'), sub: t('Ubuntu + Docker', 'Ubuntu + Docker'), tone: 'accent' }] : [])
    ]
    commands = [
      {
        label: t('اجرا روی سرور اصلی', 'Run on your server'),
        code: `curl -fsSL ${baseUrl} | sudo ${iranEnv}bash`
      }
    ]
    ports = 'TCP 80, 443, 7881 · UDP 3478, 40000–40999, 50000–50100'
  } else if (separateWeb) {
    target = 'split'
    const localVoice = multi ? 0 : 1
    title = multi
      ? t('وب مستقل + هسته + چند نود صوتی', 'Separate web + Core + multi-region voice')
      : t('وب مستقل + سرور اصلی', 'Separate web + Core API')
    summary = multi
      ? t('API، وب و هر نود صوتی را روی ماشین‌های جدا اجرا کن و هر کانال را به نود نزدیک‌تر وصل کن.', 'Run Core, web and each voice node on separate hosts, then route channels to the nearest region.')
      : t('API و LiveKit روی سرور اصلی و نسخهٔ وب روی یک میزبان جداگانه اجرا می‌شوند.', 'Core and LiveKit run on the main host while the web bundle lives on its own domain.')
    nodes = [
      { label: 'Web', sub: t('میزبان جدا', 'Separate host'), tone: 'default' },
      { label: 'Core API', sub: localVoice ? t('API + LiveKit', 'API + LiveKit') : t('API + DB', 'API + DB'), tone: 'primary' },
      ...(multi ? [{ label: 'LiveKit × 2+', sub: t('چند کشور', 'Multiple regions'), tone: 'accent' }] : [])
    ]
    commands = [
      {
        label: t('سرور ۱ · هسته (Core API)', 'Host 1 · Core API'),
        code: `curl -fsSL ${baseUrl} | sudo ${iranEnv}TISCORD_MODE=core TISCORD_LOCAL_WEB=0 TISCORD_LOCAL_VOICE=${localVoice} bash`
      },
      {
        label: t('سرور ۲ · وب مستقل (Web)', 'Host 2 · Separate Web'),
        code: `curl -fsSL ${baseUrl} | sudo TISCORD_MODE=web bash`
      },
      ...(multi ? [{
        label: t('سرور ۳+ · نود صوتی (به ازای هر کشور تکرار کن)', 'Host 3+ · Voice node (repeat per region)'),
        code: `curl -fsSL ${baseUrl} | sudo TISCORD_MODE=voice bash`
      }] : [])
    ]
    ports = 'TCP 80, 443 · LiveKit: TCP 7881, UDP 3478, 40000–40999, 50000–50100'
  } else {
    target = multi ? 'voice' : 'external'
    title = multi
      ? t('هسته و وب + چند نود صوتی منطقه‌ای', 'Core & Web + Multi-region voice')
      : t('هسته و وب + سرور صوتی جدا', 'Core & Web + Dedicated voice host')
    summary = multi
      ? t('چت و وب روی سرور اصلی می‌ماند و برای هر کشور یا منطقه یک نود LiveKit مستقل ثبت می‌کنی.', 'Keep chat and web on the main host and register a dedicated LiveKit node per country or region.')
      : t('چت و وب روی سرور اول و سرور صوتی LiveKit روی سرور دوم نصب می‌شوند.', 'Install Core and web on the first machine and a dedicated LiveKit node on the second.')
    nodes = [
      { label: 'Core + Web', sub: t('سرور اصلی', 'Main host'), tone: 'primary' },
      { label: multi ? 'LiveKit × 2+' : 'LiveKit', sub: multi ? t('چند کشور', 'Multiple regions') : t('سرور جدا', 'Dedicated host'), tone: 'accent' }
    ]
    commands = [
      {
        label: t('سرور ۱ · هسته و وب', 'Host 1 · Core & Web'),
        code: `curl -fsSL ${baseUrl} | sudo ${iranEnv}TISCORD_MODE=core TISCORD_LOCAL_WEB=1 TISCORD_LOCAL_VOICE=0 bash`
      },
      {
        label: multi ? t('سرور ۲+ · نود صوتی (برای هر منطقه تکرار کن)', 'Host 2+ · Voice node (repeat per region)') : t('سرور ۲ · نود صوتی', 'Host 2 · Voice node'),
        code: `curl -fsSL ${baseUrl} | sudo TISCORD_MODE=voice bash`
      }
    ]
    ports = 'Main: TCP 80, 443 · Voice: TCP 80, 443, 7881 · UDP 3478, 40000–40999, 50000–50100'
  }

  const withMusic = wizardState.music === true
  if (withMusic) commands[0].code = commands[0].code.replace('sudo ', 'sudo TISCORD_MUSIC=1 ')
  const chips = [
    [0, inIran ? t('داخل ایران', 'Inside Iran') : t('خارج از ایران', 'Outside Iran')],
    [1, multi ? t('چند سرور صوتی', 'Multi voice') : t('یک سرور صوتی', 'One voice')],
    [2, separateWeb ? t('وب جدا', 'Separate web') : t('وب روی سرور اصلی', 'Bundled web')],
    ...(isEz || splitVoice ? [[3, splitVoice ? t('ویس جدا', 'Separate voice') : t('یک ماشین', 'One machine')]] : [])
  ]

  const animClass = wizardState.dir === 'prev' ? 'enter-prev' : 'enter-next'
  return `<div class="wizard-progress">
      <div class="progress-track"><span style="width:100%"></span></div>
      <div class="progress-meta"><span>${icon('check')} ${t('آمادهٔ نصب', 'Ready to install')}</span>
      <button type="button" class="link-btn" data-reset>${icon('restart')}${t('شروع مجدد', 'Start over')}</button></div>
    </div>
    <div class="wizard-stage wizard-result ${animClass}">
      <div class="summary-chips">${chips.map(([idx, label]) =>
        `<button type="button" class="chip" data-jump="${idx}">${escapeText(label)} <span aria-hidden="true">✎</span></button>`).join('')}</div>
      <h2>${escapeText(title)}</h2>
      <p class="result-desc">${escapeText(summary)}</p>
      <div class="topology" dir="ltr">${nodes.map((n, i) =>
        `${i ? `<span class="topo-link">${n.tone === 'accent' && nodes.length === 2 && inIran && isEz ? '+' : icon('arrow')}</span>` : ''}<div class="topo-node ${n.tone}"><b>${escapeText(n.label)}</b><small>${escapeText(n.sub)}</small></div>`).join('')}</div>
      <label class="music-option"><input type="checkbox" data-music ${withMusic?'checked':''}>
        ${t('ربات موسیقی را روی سرور اصلی نصب کن','Install the music bot on the Core host')}</label>
      ${withMusic?`<p>${t('پس از ساخت حساب ربات و انتخاب Link music only، این دستور را در ترمینال خصوصی سرور اصلی اجرا کن.','After creating a bot and choosing Link music only, run this privately on the Core host.')} <code dir="ltr">sudo /opt/tiscord-deploy/manage music-link</code> ${link('music',docs.music.title)}</p>`:''}
      <div class="cmd-list">${commands.map(c =>
        `<div class="cmd-block"><div class="cmd-label">${escapeText(c.label)}</div>
        <div class="command"><button type="button">${icon('copy')}${t('کپی', 'Copy')}</button><pre dir="ltr"><code>${escapeText(c.code)}</code></pre></div></div>`).join('')}</div>
      ${inIran ? `<p class="iran-note">${icon('bolt')}<span>${t('حالت ایران فعال است: اسکریپت به‌صورت خودکار سریع‌ترین میرور اوبونتو و داکر هاب را انتخاب می‌کند. اگر هر کدام از نودهای صوتی هم داخل ایران هستند، همان متغیر TISCORD_IRAN=1 را قبل از bash اضافه کن.', 'Iran mode enabled: the installer benchmarks and selects the fastest Ubuntu & Docker Hub mirrors automatically. Add TISCORD_IRAN=1 before bash on any voice node located in Iran too.')}</span></p>` : ''}
      <div class="ports-bar">${icon('shield')}<span>${t('پورت‌های موردنیاز:', 'Required ports:')}</span><code dir="ltr">${ports}</code></div>
      <div class="actions wizard-actions">
        ${cta(target, docs[target].title)}
        ${multi && target !== 'voice' ? link('voice', docs.voice.title, 'btn') : ''}
        <button type="button" class="btn" data-back>${icon('back')}${t('تغییر آخرین انتخاب', 'Back')}</button>
      </div>
    </div>`
}

function renderWizard(){
  const box = $('#wizard')
  if (!box) return
  const steps = wizardSteps()
  if (wizardState.step >= steps.length) {
    box.innerHTML = wizardResult()
    return
  }
  const current = steps[wizardState.step]
  const total = steps.length
  const pct = Math.round(((wizardState.step) / total) * 100)
  const animClass = wizardState.dir === 'prev' ? 'enter-prev' : 'enter-next'

  box.innerHTML = `<div class="wizard-progress">
      <div class="step-pills">${steps.map((s, i) => {
        const cls = i < wizardState.step ? 'done' : i === wizardState.step ? 'current' : ''
        const disabled = i > wizardState.step ? 'disabled' : ''
        return `<button type="button" class="step-pill ${cls}" data-jump="${i}" ${disabled}><span>${i < wizardState.step ? icon('check') : i + 1}</span><b>${escapeText(s.short)}</b></button>`
      }).join('')}</div>
      <div class="progress-track"><span style="width:${Math.max(10, pct)}%"></span></div>
    </div>
    <div class="wizard-stage ${animClass}" data-step="${current.key}">
      <div class="stage-meta">${t('مرحله', 'Step')} ${wizardState.step + 1} ${t('از', 'of')} ${total}</div>
      <h2>${escapeText(current.q)}</h2>
      <p class="stage-hint">${escapeText(current.hint)}</p>
      <div class="choice-grid">${current.options.map((opt, idx) => {
        const selected = wizardState[current.key] === opt.value
        return `<button type="button" class="choice-card ${selected ? 'selected' : ''}" data-key="${current.key}" data-value="${opt.value}" aria-pressed="${selected}" style="--i:${idx}">
          <span class="choice-icon">${icon(opt.icon)}</span>
          <span class="choice-body">
            <span class="choice-top"><strong>${escapeText(opt.title)}</strong>${opt.badge ? `<em class="choice-badge">${escapeText(opt.badge)}</em>` : ''}</span>
            <span class="choice-desc">${escapeText(opt.desc)}</span>
          </span>
          <span class="choice-go">${icon('arrow')}</span>
        </button>`
      }).join('')}</div>
      <div class="wizard-nav">
        ${wizardState.step > 0
          ? `<button type="button" class="link-btn" data-back>${icon('back')}${t('مرحله قبل', 'Back')}</button>`
          : '<span></span>'}
        <button type="button" class="link-btn muted" data-reset>${icon('restart')}${t('شروع مجدد', 'Reset')}</button>
      </div>
    </div>`
}

let wizardTimer = null
function bindWizard(){
  const box = $('#wizard')
  if (!box) return
  box.onchange = e => {
    if (!e.target.matches('[data-music]')) return
    wizardState.music = e.target.checked
    renderWizard()
    box.querySelector('[data-music]').focus({preventScroll:true})
  }
  box.onclick = e => {
    const choice = e.target.closest('.choice-card')
    if (choice) {
      const { key, value } = choice.dataset
      wizardState[key] = value
      if (key === 'voice' || key === 'web') {
        if (wizardState.voice !== 'one' || wizardState.web !== 'bundled') wizardState.hosts = null
      }
      box.querySelectorAll('.choice-card').forEach(el => {
        const isSel = el === choice
        el.classList.toggle('selected', isSel)
        el.setAttribute('aria-pressed', String(isSel))
      })
      clearTimeout(wizardTimer)
      wizardTimer = setTimeout(() => {
        wizardState.dir = 'next'
        wizardState.step += 1
        renderWizard()
      }, 170)
      return
    }
    const jump = e.target.closest('[data-jump]')
    if (jump && !jump.disabled) {
      clearTimeout(wizardTimer)
      const target = Number(jump.dataset.jump)
      wizardState.dir = target < wizardState.step ? 'prev' : 'next'
      wizardState.step = target
      renderWizard()
      return
    }
    if (e.target.closest('[data-back]')) {
      clearTimeout(wizardTimer)
      const steps = wizardSteps()
      wizardState.dir = 'prev'
      wizardState.step = Math.max(0, Math.min(wizardState.step - 1, steps.length - 1))
      renderWizard()
      return
    }
    if (e.target.closest('[data-reset]')) {
      clearTimeout(wizardTimer)
      wizardState.step = 0
      wizardState.music = false
      wizardState.iran = null
      wizardState.voice = null
      wizardState.web = null
      wizardState.hosts = null
      wizardState.dir = 'prev'
      renderWizard()
    }
  }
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
    ${page==='join'?`<div id="downloads" aria-live="polite"><a class="btn primary" href="${release}">${icon('download')}${t('دانلود از گیت‌هاب','Download on GitHub')}</a></div>`:`<div class="map" dir="ltr">${escapeText(g.map)}</div>`}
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
  $('footer').innerHTML=link('home',brand,'brand')+`<a href="${org}/docs">Docs ↗</a><a href="${org}">GitHub ↗</a><a href="mobile/privacy.html#${lang}">${t('حریم خصوصی موبایل','Mobile privacy')}</a><a href="mobile/support.html#${lang}">${t('پشتیبانی','Support')}</a><a href="mobile/rules.html#${lang}">${t('قوانین','Rules')}</a>`
  if(page==='host'){renderWizard(); bindWizard()}
  if(page==='join') showDownloads(location.hash.split('/')[3])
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
    button.innerHTML=icon('check')+t('کپی شد','Copied')
  }catch{
    window.getSelection().selectAllChildren(code)
    button.textContent=t('دستی کپی کن','Copy manually')
  }
  setTimeout(()=>button.innerHTML=icon('copy')+t('کپی','Copy'),1800)
}
window.onhashchange=render
render()
