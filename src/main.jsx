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
const fromHash = () => window.location.hash.startsWith('#/') ? window.location.hash.slice(1) : null
const randomKey = () => Math.random().toString(36).slice(2,10)
const makeLocation = (path,state,key) => ({
  pathname:path.pathname||'/',search:path.search||'',hash:path.hash||'',state:state??null,key:key||randomKey()
})
const readEntry = () => {
  const current=window.history.state
  const hash=fromHash()
  if(hash)return {location:makeLocation(parsePath(hash),null),idx:0}
  if(current?.[routeKey])return {location:current[routeKey],idx:current.idx||0}
  return {location:makeLocation({pathname:'/'},null),idx:0}
}
const initial=readEntry()
window.history.replaceState({...window.history.state,[routeKey]:initial.location,idx:initial.idx},'',canonical)
function WellsRouter({children}){
  const [entry,setEntry]=useState({...initial,action:'POP'})
  useLayoutEffect(()=>{
    const pop=()=>{
      const next=readEntry()
      if(window.location.hash||window.location.search)window.history.replaceState({...window.history.state,[routeKey]:next.location,idx:next.idx},'',canonical)
      setEntry({...next,action:'POP'})
    }
    window.addEventListener('popstate',pop)
    return()=>window.removeEventListener('popstate',pop)
  },[])
  const navigator=useMemo(()=>{
    const navigate=(to,state,replace)=>{
      const path=typeof to==='string'?parsePath(to):to
      const location=makeLocation(path,state)
      const idx=(window.history.state?.idx||0)+(replace?0:1)
      window.history[replace?'replaceState':'pushState']({[routeKey]:location,idx},'',canonical)
      setEntry({location,idx,action:replace?'REPLACE':'PUSH'})
    }
    return {createHref:()=>canonical,go:delta=>window.history.go(delta),push:(to,state)=>navigate(to,state,false),replace:(to,state)=>navigate(to,state,true)}
  },[])
  return <Router location={entry.location} navigationType={entry.action} navigator={navigator}>{children}</Router>
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><WellsRouter><DemoApp/></WellsRouter></React.StrictMode>
)
