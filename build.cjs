const fs = require('node:fs')
const read = file => fs.readFileSync(file,'utf8')
const packages = ['@fontsource/barlow-condensed','@fontsource-variable/inter','@tabler/icons'].map(p=>'node_modules/'+p)
const font = (i,file)=>fs.readFileSync(packages[i]+'/files/'+file+'.woff2').toString('base64')
const icons = Object.fromEntries('search star arrow-up-right x mouse copy info-circle external-link check chevron-down'.split(' ').map(name=>[name,read(packages[2]+'/icons/outline/'+name+'.svg')]))
const html=read('index.template').replace('DISPLAY_FONT',font(0,'barlow-condensed-latin-800-italic')).replace('TEXT_FONT',font(1,'inter-latin-wght-normal')).replace('ICON_DATA',JSON.stringify(icons)).replace('PLAYER_DATA',read('players.json'))
fs.mkdirSync('dist',{recursive:true})
fs.copyFileSync('README.md','dist/README.md')
fs.writeFileSync('dist/launch.sh',read('launch.sh').replaceAll('\r\n','\n'))
fs.chmodSync('dist/launch.sh',0o755)
fs.writeFileSync('dist/Finder.html',html)
fs.writeFileSync('dist/Licenses.txt',packages.map(p=>p+'\n'+read(p+'/LICENSE')).join('\n\n'))
fs.writeFileSync('dist/Fortnite Sens Finder.cmd',`@echo off
set "edge=%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe"
if not exist "%edge%" set "edge=%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe"
if exist "%edge%" (
 start "" "%edge%" "--app=file:///%~dp0Finder.html"
) else (
 start "" "%~dp0Finder.html"
)
`.replaceAll('\n','\r\n'))
