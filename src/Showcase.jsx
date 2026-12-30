import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight} from 'lucide-react'
import {dishes} from './data'

function Stamp(){
 return <div className="stamp" aria-hidden="true"><svg viewBox="0 0 124 124">
   <defs>
     <path id="top" d="M 15,62 a 47,47 0 1,1 94,0"/>
     <path id="bottom" d="M 9,62 a 53,53 0 0,0 106,0"/>
   </defs>
   <circle cx="62" cy="62" r="61" fill="currentColor"/>
   <circle cx="62" cy="62" r="57" fill="none" stroke="#fff4dd" strokeWidth=".7"/>
   <g textAnchor="middle" fill="#fff4dd" fontSize="10" letterSpacing="2.3" fontWeight="600">
     <text><textPath href="#top" startOffset="50%">PELICAN KITCHEN</textPath></text>
     <text><textPath href="#bottom" startOffset="50%">RĪGA • LATVIA</textPath></text>
     <path d="M12 69l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z M112 69l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/>
   </g>
 </svg><img src="/pelican.svg" width="69" height="70" alt=""/></div>
}

export function Showcase({t}){
 const [{index,dir},setSlide]=useState({index:0,dir:1})
 const [turned,turn]=useState(false)
 const canvas=useRef(), scene=useRef(), poster=useRef(), start=useRef(null), swiped=useRef(false)
 const kind=dishes[index]
 function retry(e){
   const image=e.currentTarget
   if(!image.srcset)return
   const other=image.currentSrc.endsWith('-sm.webp')?'':'-sm'
   image.removeAttribute('srcset')
   image.src='/images/'+kind+other+'.webp'
 }
 const move=step=>{
   turn(false)
   setSlide(old=>({index:(old.index+step+dishes.length)%dishes.length,dir:step}))
 }
 useEffect(()=>{
   let active=true
   const reduce=matchMedia('(prefers-reduced-motion: reduce)')
   async function load(){
     if(reduce.matches){
       scene.current?.dispose()
       scene.current=null
       return
     }
     if(!window.WebGL2RenderingContext || !canvas.current.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))return
     try{
       const {mount}=await import('./porcelain')
       if(!active||reduce.matches)return
       scene.current=mount(canvas.current)
       const image=poster.current
       if(image.complete&&image.naturalWidth)scene.current.show(image,image.dataset.id,1)
       scene.current.turn(image.dataset.turned==='true')
     }catch{scene.current?.dispose();scene.current=null}
   }
   load()
   reduce.addEventListener('change',load)
   return ()=>{active=false;reduce.removeEventListener('change',load);scene.current?.dispose()}
 },[])
 function onKey(e){
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
     e.preventDefault();move(e.key==='ArrowRight'?1:-1)
   }
 }
 function drag(e){
   const b=e.currentTarget.getBoundingClientRect()
   scene.current?.tilt(2*(e.clientX-b.left)/b.width-1,2*(e.clientY-b.top)/b.height-1)
 }
 function release(e){
   if(start.current===null)return
   const dx=e.clientX-start.current
   start.current=null
   if(Math.abs(dx)>45){swiped.current=true;move(dx<0?1:-1)}
   scene.current?.tilt(0,0)
 }
 return <div className="showcase" role="group" aria-label={t.show} onKeyDown={onKey}>
    <div className="stage">
      <button className="plate" aria-label={turned?t.reset:t.rotate} aria-pressed={turned} title={turned?t.reset:t.rotate}
        onPointerDown={e=>{swiped.current=false;start.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
        onPointerMove={drag} onPointerLeave={()=>scene.current?.tilt(0,0)}
        onPointerCancel={()=>{start.current=null;scene.current?.tilt(0,0)}} onPointerUp={release}
        onClick={e=>{if(swiped.current&&e.detail)return;scene.current?.turn(!turned);turn(!turned)}}>
        <div className="surface" key={kind} style={{'--dir':dir}}>
          <img ref={poster} data-id={kind} data-turned={turned} draggable="false" alt={t.names[index]} width="1254" height="1254"
            src={'/images/'+kind+'.webp'} srcSet={'/images/'+kind+'-sm.webp 720w, /images/'+kind+'.webp 1254w'}
            sizes="(max-width: 760px) 85vw, 46vw" fetchPriority="high"
            onError={retry} onLoad={e=>{scene.current?.show(e.target,kind,dir);scene.current?.turn(turned)}} />
        </div>
        <canvas aria-hidden="true" ref={canvas}/>
      </button>
      <Stamp/>
    </div>
    <div className="controls">
      <button className="round" onClick={()=>move(-1)} aria-label={t.prev}><ArrowLeft/></button>
      <div className="caption">
        <span key={index} aria-live="polite" aria-atomic="true">{t.names[index]}</span>
        <div className="dots" aria-hidden="true">{dishes.map((id,i)=><i key={id} className={index===i?'current':''}/>)}</div>
      </div>
      <button className="round" onClick={()=>move(1)} aria-label={t.next}><ArrowRight/></button>
    </div>
 </div>
}
