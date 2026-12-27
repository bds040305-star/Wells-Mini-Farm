// Stable entry: always resolve the newest release before mounting the demo.
const base=new URL('./',import.meta.url);
const fallback={"entry":"assets/index-Bdv8jAgs.js","style":"assets/index-Cl9gT2XS.css"};
async function boot(){
 const request=new URL('release.json',base);
 request.searchParams.set('fresh',Date.now().toString());
 let release=fallback;
 try{
  const response=await fetch(request,{cache:'no-store',credentials:'same-origin'});
  if(!response.ok)throw Error('release manifest');
  const value=await response.json();
  if(!/^assets\/index-[\w-]+\.js$/.test(value.entry)||!/^assets\/index-[\w-]+\.css$/.test(value.style))throw Error('invalid release');
  release=value;
 }catch(error){console.warn('Using the embedded release',error);}
 const href=new URL(release.style,base).href;
 let stylesheet=[...document.querySelectorAll('link[rel=stylesheet]')].find(link=>link.href===href);
 if(!stylesheet){stylesheet=document.createElement('link');stylesheet.rel='stylesheet';stylesheet.href=href;document.head.append(stylesheet);}
 for(const link of document.querySelectorAll('link[rel=stylesheet]')){if(link!==stylesheet&&link.href.startsWith(base.href+'assets/index-'))link.remove();}
 await import(new URL(release.entry,base).href);
}
if(!globalThis.__wellsReleaseBoot)globalThis.__wellsReleaseBoot=boot().catch(error=>{console.error('Wells release failed',error);});
