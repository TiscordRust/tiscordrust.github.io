// Only link to installation packages listed on the official release.
const platforms = {
  windows: ['Windows', 'window', ['EXE','MSI']],
  macos: ['macOS', 'laptop', ['DMG']],
  linux: ['Linux', 'terminal', ['AppImage','DEB','RPM']],
  web: ['Web', 'globe', []]
}

function packagesFor(data) {
  if (!/^client-v[\d.]+$/.test(data?.tag_name) || !Array.isArray(data.assets)) return []
  const base = org+'/client/releases/download/'+data.tag_name+'/'
  const packages = []
  for (const {name} of data.assets) {
    if (!/^Tiscord[_-][\w.-]+$/i.test(name)) continue
    const ext = name.split('.').pop().toLowerCase()
    const os = Object.keys(platforms).find(id=>platforms[id][2].some(f=>f.toLowerCase()===ext))
    if (!os) continue
    const arch = /[_.](arm64|aarch64)[_.-]/i.test(name) ? 'arm64'
      : /[_.](x64|x86_64|amd64)[_.-]/i.test(name) ? 'x64' : null
    if (!arch) continue
    const format = platforms[os][2].find(f=>f.toLowerCase()===ext)
    packages.push({os,arch,format,href:base+name})
  }
  return packages.sort((a,b)=>a.os.localeCompare(b.os) || b.arch.localeCompare(a.arch)
    || platforms[a.os][2].indexOf(a.format)-platforms[b.os][2].indexOf(b.format))
}

async function device(nav) {
  const agent = nav.userAgent || ''
  const platform = nav.userAgentData?.platform || nav.platform || ''
  const hint = platform+' '+agent
  if (nav.userAgentData?.mobile || /Android|iPhone|iPad|iPod|CrOS|Mobile/i.test(hint)
    || (/Mac/i.test(platform) && nav.maxTouchPoints>1)) return {os:'web'}
  const os = /Win32|Win64|Windows/i.test(hint) ? 'windows' : /Mac/i.test(hint) ? 'macos'
    : /Linux/i.test(hint) ? 'linux' : null
  let arch
  try {
    const cpu = await nav.userAgentData?.getHighEntropyValues(['architecture','bitness'])
    if (cpu?.bitness==='64') arch = {arm:'arm64',x86:'x64'}[cpu.architecture]
  } catch { /* Browser declined architecture hints. */ }
  // An Apple silicon Mac can also report "Intel Mac" in the user agent.
  if (!arch && os!=='macos') {
    if (/arm64|aarch64/i.test(hint)) arch='arm64'
    else if (/x86_64|amd64|Win64|x64/i.test(hint)) arch='x64'
  }
  return {os,arch}
}

let releaseRequest
async function showDownloads(selected) {
  const box = $('#downloads')
  const [hardware, data] = await Promise.all([
    device(navigator),
    releaseRequest ??= Promise.resolve().then(()=>fetch('https://api.github.com/repos/TiscordRust/client/releases/latest',
      {signal:AbortSignal.timeout(4500)})).then(r=>r.ok?r.json():null).catch(()=>null)
  ])
  if (!box.isConnected) return
  const current = data && Array.isArray(data.assets) ? data : releaseSnapshot
  const files = packagesFor(current)
  const manual = Object.hasOwn(platforms,selected)
  const os = manual ? selected : hardware.os
  const arch = os===hardware.os ? hardware.arch : null
  const cpu = (id,kind) => id==='macos' ? (kind==='arm64'?'Apple silicon':'Intel') : kind
  const match = files.find(f=>f.os===os && f.arch===arch)
  const webText = t('آدرس HTTPS انجمن را در مرورگر باز کن. روی موبایل می‌توانی آن را به صفحهٔ اصلی اضافه کنی.','Open your community’s HTTPS address in a browser. On mobile, add it to your home screen.')
  const caption = manual ? t('انتخاب شما','Your selection') : t('پیشنهاد برای این دستگاه','Recommended for this device')
  const heading = os==='web' ? t('نسخهٔ وب','Web app') : platforms[os]?.[0]
  const message = !os ? t('سیستم‌عامل را از فهرست زیر انتخاب کن.','Choose your operating system below.')
    : os==='web' ? webText
    : !files.length ? t('فایل‌ها را در گیت‌هاب بررسی کن.','Check the available packages on GitHub.')
    : !arch ? t('نوع پردازنده‌ات را در فهرست زیر انتخاب کن.','Select your processor below.')
    : !match ? t('برای این پردازنده در این نسخه فایلی نیست. از نسخهٔ وب استفاده کن.','This release has no package for your processor. Use the web app.')
    : ''
  const rows = Object.entries(platforms).map(([id,[label,symbol]])=>{
    const groups = ['x64','arm64'].map(kind=>{
      const builds = files.filter(f=>f.os===id && f.arch===kind)
      return `<div class="builds"><bdi>${cpu(id,kind)}</bdi>${builds.map(f=>
        `<a href="${f.href}" aria-label="${label} ${cpu(id,kind)} ${f.format}">${f.format} ${icon('download')}</a>`).join('')
        || `<span>${t('در این نسخه موجود نیست','Unavailable in this release')}</span>`}</div>`
    }).join('')
    return `<div class="os-row ${id===os?'chosen':''}" data-os="${id}">
      <strong>${icon(symbol)}<bdi>${label}</bdi></strong>
      <div>${id==='web' ? webText : files.length ? groups : `<a href="${release}">${t('مشاهدهٔ نسخه‌ها','Check releases')} ↗</a>`}</div></div>`
  }).join('')
  box.innerHTML = `<div class="suggestion">
    <div><small>${os?caption:t('دانلود برنامه','Get the app')}</small>
    ${heading?`<h2><bdi>${heading}${arch?' · '+cpu(os,arch):''}</bdi></h2>`:''}
    ${message?`<p>${message}</p>`:''}</div>
    ${match?`<a class="btn primary" href="${match.href}">${icon('download')}${t('دانلود','Download')} ${match.format}</a>`:''}
    </div>
    <div class="release-bar"><b>${t('همهٔ سیستم‌عامل‌ها','All platforms')}</b>
      <a href="${release}">${t('آخرین انتشار','Latest release')} ↗</a></div>
    ${rows}
    <div class="release-bar">${files.length?`<bdi>${current.tag_name}</bdi>`:''}
      ${files.length && current.assets.some(a=>a.name==='SHA256SUMS')?`<a href="${org}/client/releases/download/${current.tag_name}/SHA256SUMS">${icon('shield')} SHA256SUMS</a>`:''}
      <a href="${org}/client/releases">${t('نسخه‌های قبلی','Older versions')} ↗</a></div>`
}
