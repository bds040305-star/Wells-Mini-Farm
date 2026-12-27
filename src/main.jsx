import React, {useLayoutEffect,useMemo,useState} from 'react'
import ReactDOM from 'react-dom/client'
import { Router, parsePath } from 'react-router-dom'
import DemoApp from './figma/DemoApp'
import './figma/demo.css'
import './figma/layout.css'

// Keep the shareable Pages address clean while storing view history separately.
// Legacy links such as #/notifications/3 still initialize the correct view.
const base = import.meta.env.BASE_URL
const canonical = new URL(base, window.location.origin).pathname
const routeKey = 'wellsRoute'
const runKey = 'wellsNavigationRun'
const restartParam = new URLSearchParams(window.location.search).has('restart')
const fromHash = () => window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : null
const randomKey = () => Math.random().toString(36).slice(2,10)
let run = (()=>{try{const previous=sessionStorage.getItem(runKey);const next=restartParam||!previous?randomKey():previous;sessionStorage.setItem(runKey,next);return next}catch{return randomKey()}})()
const freshRun=()=>{run=randomKey();try{sessionStorage.setItem(runKey,run)}catch{}}
const makeLocation = (path,state,key) => ({
  pathname:path.pathname||'/',search:path.search||'',hash:path.hash||'',state:state??null,key:key||randomKey()
})
const readEntry = () => {
  const current=window.history.state
  const hash=fromHash()
  if(hash)return {location:makeLocation(parsePath(hash),null),idx:0}
  if(current?.[routeKey]&&current?.[runKey]===run)return {location:current[routeKey],idx:current.idx||0}
  return {location:makeLocation({pathname:'/'},null),idx:0}
}
// An ordinary load always opens the latest home. Explicit legacy deep links
// are still supported for portfolio previews; past in-app history is never restored on reload.
const initial=restartParam?{location:makeLocation({pathname:'/'},null),idx:0}:fromHash()?readEntry():{location:makeLocation({pathname:'/'},null),idx:0}
if(!fromHash()&&!restartParam)freshRun()
window.history.replaceState({[routeKey]:initial.location,[runKey]:run,idx:initial.idx},'',canonical)
function WellsRouter({children}){
  const [entry,setEntry]=useState({...initial,action:'POP'})
  useLayoutEffect(()=>{
    const pop=()=>{
      const next=readEntry()
      if(window.location.hash||window.location.search||window.history.state?.[runKey]!==run)window.history.replaceState({[routeKey]:next.location,[runKey]:run,idx:next.idx},'',canonical)
      setEntry({...next,action:'POP'})
    }
    const restart=event=>{
      freshRun()
      const location=makeLocation({pathname:'/'},null)
      window.history.replaceState({[routeKey]:location,[runKey]:run,idx:0},'',canonical)
      setEntry({location,idx:0,action:'REPLACE'})
      if(event.detail?.reload){
        // Bypass a stale Pages HTML cache once, then remove the temporary query
        // immediately when the fresh document initializes.
        const latest=new URL(canonical,window.location.origin)
        latest.searchParams.set('restart',String(Date.now()))
        window.location.replace(latest.href)
      }
    }
    window.addEventListener('popstate',pop)
    window.addEventListener('wells-restart',restart)
    return()=>{window.removeEventListener('popstate',pop);window.removeEventListener('wells-restart',restart)}
  },[])
  const navigator=useMemo(()=>{
    const navigate=(to,state,replace)=>{
      const path=typeof to==='string'?parsePath(to):to
      const location=makeLocation(path,state)
      const idx=(window.history.state?.idx||0)+(replace?0:1)
      window.history[replace?'replaceState':'pushState']({[routeKey]:location,[runKey]:run,idx},'',canonical)
      setEntry({location,idx,action:replace?'REPLACE':'PUSH'})
    }
    return {createHref:()=>canonical,go:delta=>window.history.go(delta),push:(to,state)=>navigate(to,state,false),replace:(to,state)=>navigate(to,state,true)}
  },[])
  return <Router location={entry.location} navigationType={entry.action} navigator={navigator}>{children}</Router>
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><WellsRouter><DemoApp/></WellsRouter></React.StrictMode>
)
