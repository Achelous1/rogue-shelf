const fs=require('fs')
require("esbuild").buildSync({entryPoints:['src/main.js'],bundle:true,minify:true,outfile:'public/app.js',legalComments:'inline'})
// The offline version carries every resource in a single document, including credits.
function read(file){return fs.readFileSync('public/'+file,'utf8')}
const types={woff2:'font/woff2',webp:'image/webp',svg:'image/svg+xml'}
const notices=['three/LICENSE','@fontsource/anton/LICENSE','@fontsource/rajdhani/LICENSE','pretendard/dist/LICENSE.txt'].map(n=>n+'\n'+fs.readFileSync('node_modules/'+n,'utf8')).join('\n\n')
fs.writeFileSync('public/NOTICE.txt',notices)
const css=read('ui.css').replace(/url\(([^)]+)\)/g,(_,n)=>'url(data:'+types[n.split('.')[1]]+';base64,'+fs.readFileSync('public/'+n).toString('base64')+')')
// Keep the game logic and touch layout in sync on returning players' devices.
const entry='../../mecha-rex.html'
const html=fs.readFileSync(entry,'utf8').replace(
 /games\/mecha-rex\/public\/(app\.js|ui\.css)(?:\?v=[^"]*)?/g,
 (_,file)=>{
  const version=require('node:crypto').createHash('sha256').update(read(file)).digest('hex').slice(0,12)
  return 'games/mecha-rex/public/'+file+'?v='+version
 })
fs.writeFileSync(entry,html)
const page=html
 .replace(/^.*data-site.*$/gm,'')
 .replace(/<link rel="preload".*?>/,'').replace(/<link rel="stylesheet".*?>/,()=>'<style>'+css+'</style>').replace(/<script src="games\/mecha-rex\/public\/app\.js(?:\?v=[^"]*)?".*?<\/script>/,()=>'<script>'+read('app.js').replace(/<\/script/gi,'<\\/script')+'</script>\n<!--\n'+notices+'\n-->')
fs.writeFileSync('Mecha-Rex.html',page)
