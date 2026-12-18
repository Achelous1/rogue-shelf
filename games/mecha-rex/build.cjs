const fs=require('fs')
require("esbuild").buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,outfile:'public/app.js',legalComments:'inline'})
// The offline version carries every resource in a single document, including credits.
function read(file){return fs.readFileSync('public/'+file,'utf8')}
const types={woff2:'font/woff2',webp:'image/webp',svg:'image/svg+xml'}
const notices=['three/LICENSE','@fontsource/anton/LICENSE','@fontsource/rajdhani/LICENSE','pretendard/dist/LICENSE.txt'].map(n=>n+'\n'+fs.readFileSync('node_modules/'+n,'utf8')).join('\n\n')
fs.writeFileSync('public/NOTICE.txt',notices)
const css=read('ui.css').replace(/url\(([^)]+)\)/g,(_,n)=>'url(data:'+types[n.split('.')[1]]+';base64,'+fs.readFileSync('public/'+n).toString('base64')+')')
const page=fs.readFileSync('../../mecha-rex.html','utf8')
 .replace(/^.*data-site.*$/gm,'')
 .replace(/<link rel="preload".*?>/,'').replace(/<link rel="stylesheet".*?>/,()=>'<style>'+css+'</style>').replace(/<script src="games\/mecha-rex\/public\/app.js".*?<\/script>/,()=>'<script>'+read('app.js').replace(/<\/script/gi,'<\\/script')+'</script>\n<!--\n'+notices+'\n-->')
fs.writeFileSync('Mecha-Rex.html',page)
require('child_process').execFileSync('python3',['-c',`
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from pathlib import Path
with ZipFile('public/Mecha-Rex.zip','w') as z:
 for name in ('Mecha-Rex.html', 'README.txt'):
  z.writestr(ZipInfo(name),Path(name).read_bytes(),compress_type=ZIP_DEFLATED,compresslevel=9)
`])
