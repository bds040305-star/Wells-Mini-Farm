// Create a stable, cache-aware release entry and backward-compatible old URLs.
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
import {join} from 'node:path'
const dist='dist'
const indexPath=join(dist,'index.html')
const html=readFileSync(indexPath,'utf8')
const entryMatch=html.match(/src="([^"]*\/assets\/index-[^"]+\.js)"/)
const cssMatch=html.match(/href="([^"]*\/assets\/index-[^"]+\.css)"/)
if(!entryMatch||!cssMatch)throw new Error('Missing generated entry or stylesheet')
const assetRoot=entryMatch[1].split('/assets/')[0]+'/'
const entry=entryMatch[1].slice(assetRoot.length)
const style=cssMatch[1].slice(assetRoot.length)
const manifest={entry,style}
writeFileSync(join(dist,'release.json'),JSON.stringify(manifest))
const fallback=JSON.stringify(manifest)
const loader=`// Stable entry: always resolve the newest release before mounting the demo.
const base=new URL('./',import.meta.url);
const fallback=${fallback};
async function boot(){
 const request=new URL('release.json',base);
 request.searchParams.set('fresh',Date.now().toString());
 let release=fallback;
 try{
  const response=await fetch(request,{cache:'no-store',credentials:'same-origin'});
  if(!response.ok)throw Error('release manifest');
  const value=await response.json();
  if(!/^assets\\/index-[\\w-]+\\.js$/.test(value.entry)||!/^assets\\/index-[\\w-]+\\.css$/.test(value.style))throw Error('invalid release');
  release=value;
 }catch(error){console.warn('Using the embedded release',error);}
 const href=new URL(release.style,base).href;
 let stylesheet=[...document.querySelectorAll('link[rel=stylesheet]')].find(link=>link.href===href);
 if(!stylesheet){stylesheet=document.createElement('link');stylesheet.rel='stylesheet';stylesheet.href=href;document.head.append(stylesheet);}
 for(const link of document.querySelectorAll('link[rel=stylesheet]')){if(link!==stylesheet&&link.href.startsWith(base.href+'assets/index-'))link.remove();}
 await import(new URL(release.entry,base).href);
}
if(!globalThis.__wellsReleaseBoot)globalThis.__wellsReleaseBoot=boot().catch(error=>{console.error('Wells release failed',error);});
`;
writeFileSync(join(dist,'release.js'),loader)
const freshHTML=html.replace(entryMatch[1],assetRoot+'release.js')
  .replace('<head>','<head><meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache">')
writeFileSync(indexPath,freshHTML)
const bridge='// Retired release; always load the active release.\nimport "../release.js";\n'
// Retain the old URLs as tiny forwarding files, not old application builds.
// This also repairs cached HTML that still references an earlier entry.
const oldAssets=existsSync('assets')?readdirSync('assets'):[]
const entryName=entry.split('/').pop()
const styleName=style.split('/').pop()
const hideArrows='\n.wf-veg-arrow{display:none!important}\n'
for(const name of oldAssets){
 if(/^index-[\w-]+\.js$/.test(name)&&name!==entryName)writeFileSync(join(dist,'assets',name),bridge)
 if(/^index-[\w-]+\.css$/.test(name)&&name!==styleName)writeFileSync(join(dist,'assets',name),'@import url("./'+styleName+'");'+hideArrows)
}
// This particular old stylesheet belonged to the retired clickable-arrow build.
writeFileSync(join(dist,'assets','section-01-CqdLGNNB.css'),hideArrows)
console.log('Active release:',entry,'with legacy entry forwarding')
