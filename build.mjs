import { readFileSync as read, writeFileSync as write, mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const source = process.argv[2] || '../docs'
const data = {en:{}, fa:{}}
for (const id of ['join','install','split','external','voice','move','care','music']) {
  for (const lang of Object.keys(data)) {
    const file = join(source,'site',id+'.'+lang+'.md')
    const [head,...sections] = read(file,'utf8').trim().replaceAll('\r','').split('\n\n## ')
    const [title,map] = head.slice(2).split('\n\n')
    assert(head.startsWith('# ') && title && map && sections.length, file)
    const steps = sections.map(section => {
      const [heading,body,block] = section.split('\n\n')
      assert(heading && body && (!block || /^\x60{3}sh\n[^\x60]+\n\x60{3}$/.test(block)), file)
      assert.equal(section.split('\n\n').length, block ? 3 : 2)
      return {heading,body,code:block?.slice(6,-4)}
    })
    data[lang][id] = {title,map,steps}
  }
  assert.deepEqual(data.en[id].steps.map(s=>s.code),data.fa[id].steps.map(s=>s.code))
}
mkdirSync('_site',{recursive:true})
mkdirSync('_site/mobile',{recursive:true})
for (const name of ['privacy.html','support.html','rules.html','mobile.css']) {
  copyFileSync(join('public','mobile',name),join('_site','mobile',name))
}
for (const file of ['index.html','app.js','downloads.js','style.css','server.svg','logo.png','inter-latin-wght-normal.woff2','vazirmatn-arabic-wght-normal.woff2','inter-LICENSE.txt','vazirmatn-LICENSE.txt']) {
  copyFileSync(join('public',file),join('_site',file))
}
copyFileSync(join(source,'screenshots/dark-workspace.png'),'_site/workspace.png')
for(const image of ['music-console','media-region','channel-routing','settings-voice-audio','superadmin-overview']){
  copyFileSync(join(source,'screenshots',image+'.png'),join('_site',image+'.png'))
}
write('_site/guides.js','const guides = '+JSON.stringify(data)+';\n')
console.log('Validated sixteen guides')
const {tag_name, assets} = JSON.parse(read('release.json','utf8'))
const snapshot = {tag_name, assets:assets.map(({name})=>({name}))}
write('_site/release.js','const releaseSnapshot = '+JSON.stringify(snapshot)+';\n')
