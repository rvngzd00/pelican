import React,{useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowDown,ArrowUp,ArrowUpRight,Check,ChevronDown,Clock3,Copy,MapPin,Menu,Phone,X} from 'lucide-react'
import {address,copy,dial,directions,hours,hoursIndex,tel} from './data'
import {Showcase} from './Showcase'
import '@fontsource-variable/dm-sans'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-ext-500.css'
import '@fontsource/cormorant-garamond/latin-ext-500-italic.css'
import '@fontsource/cormorant-garamond/cyrillic-500.css'
import '@fontsource/cormorant-garamond/cyrillic-500-italic.css'
import './style.css'

const anchors=['home','menu','about','contact']
function Logo(){
 return <a href="#home" className="brand" aria-label="Pelican Kitchen">
   <img src="/pelican.svg" alt="" width="58" height="60"/>
   <span>Pelican <small>Kitchen</small></span>
 </a>
}

function Header({t,lang,setLang,book}){
 const [panel,setPanel]=useState(null)
 const [active,setActive]=useState('home')
 const mobile=useRef(),languages=useRef(),header=useRef()
 useEffect(()=>{
   function update(){
     const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4
     setActive(end?'contact':anchors.filter(id=>document.getElementById(id).getBoundingClientRect().top<=innerHeight*.32).pop()||'home')
   }
   function close(e){if(!header.current.contains(e.target))setPanel(null)}
   update()
   window.addEventListener('scroll',update,{passive:true})
   window.addEventListener('pointerdown',close)
   window.addEventListener('focusin',close)
   return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('pointerdown',close);window.removeEventListener('focusin',close)}
 },[])
 useEffect(()=>{
   if(panel==='nav') header.current.querySelector('nav a').focus({preventScroll:true})
 },[panel])
 const toggle=p=>setPanel(panel===p?null:p)
 return <header ref={header} onKeyDown={e=>{if(e.key==='Escape'&&panel){(panel==='nav'?mobile:languages).current.focus();setPanel(null)}}}
     onClick={e=>{if(e.target.closest('a'))setPanel(null)}}>
   <div className="shell bar">
    <Logo/>
    <nav id="links" className={panel==='nav'?'open':''}>
      {anchors.map((name,i)=><a key={name} href={'#'+name} aria-current={active===name?'location':undefined}>{t.nav[i]}</a>)}
    </nav>
    <div className="actions">
     <div className="lang">
      <button ref={languages} aria-label={t.language+' '+lang.toUpperCase()} aria-expanded={panel==='lang'} onClick={()=>toggle('lang')}>{lang.toUpperCase()} <ChevronDown size={15}/></button>
      {panel==='lang'&&<div className="options">
       {Object.entries({en:'English',lv:'Latviešu',ru:'Русский'}).map(([id,name])=>
        <button key={id} lang={id} onClick={()=>{setLang(id);setPanel(null);languages.current.focus()}}>{name} {lang===id&&<Check size={16}/>}</button>)}
      </div>}
     </div>
     <button className="cta" onClick={()=>{setPanel(null);book()}}>{t.book} <ArrowUpRight/></button>
     <button className="mobile" ref={mobile} aria-label={panel==='nav'?t.close:t.nav[1]} aria-expanded={panel==='nav'} aria-controls="links" onClick={()=>toggle('nav')}>{panel==='nav'?<X/>:<Menu/>}</button>
    </div>
   </div>
 </header>
}
function Hours({t,day}){
 return <div className="hours">
  <h3>{t.hours}</h3>
  {hours.map((range,i)=><div className={i===day?'now':''} key={range}><span>{t.days[i]}</span><span>{range}</span></div>)}
  <small>{t.seasonal}</small>
 </div>
}
function Reservation({t,day,dialog}){
 const [copied,setCopied]=useState(false)
 const number=useRef()
 async function save(){
   try{await navigator.clipboard.writeText(tel);setCopied(true)}
   catch{const selection=window.getSelection();selection.selectAllChildren(number.current)}
 }
 return <dialog ref={dialog} onClose={()=>setCopied(false)} onClick={e=>{if(e.target===e.currentTarget)dialog.current.close()}} aria-labelledby="book">
   <div className="booking">
    <button className="round close" aria-label={t.close} onClick={()=>dialog.current.close()}><X/></button>
    <img height="63" width="60" src="/pelican.svg" alt=""/>
    <h2 id="book">{t.book}</h2>
    <p>{t.reserveText}</p>
    <a className="cta" href={dial}><Phone/> {t.call}</a>
    <button className="copy" onClick={save} aria-label={t.copy+' '+tel}><span ref={number}>{tel}</span>{copied?<Check size="17"/>:<Copy size="17"/>}<small aria-live="polite">{copied&&t.copied}</small></button>
    <Hours t={t} day={day}/>
   </div>
 </dialog>
}

function FoodMenu({t,book}){
 const [meal,setMeal]=useState(0)
 return <section id="menu" className="shell split">
   <div className="menu-copy">
    <div className="label">{t.selection}</div>
    <h2>{t.menuTitle}</h2>
    <div className="tabs">{t.categories.map((cat,i)=><button key={cat} aria-pressed={i===meal} onClick={()=>setMeal(i)}>{cat}</button>)}</div>
    <ul key={meal} className="dish-list">
      {t.dishes[meal].map(d=><li key={d}>{d}</li>)}
    </ul>
    <p className="note">{t.note}</p>
    <button className="textlink" onClick={book}>{t.book} <ArrowUpRight/></button>
   </div>
   <div className="dish-art" aria-hidden="true">
     <img key={meal} loading="lazy" src={'/images/'+(meal?'octopus':'cakes')+'.webp'} width="1254" height="1254" alt=""/>
   </div>
 </section>
}

function App(){
 const [lang,setLang]=useState(()=>{
    try{return Object.keys(copy).find(l=>l===localStorage.getItem('pelican-lang'))||'en'}
    catch{return 'en'}
 })
 const [day,setDay]=useState(()=>hoursIndex(new Date()))
 const dialog=useRef()
 const book=()=>dialog.current.showModal()
 const t=copy[lang]
 useEffect(()=>{
   document.documentElement.lang=lang
   try{localStorage.setItem('pelican-lang',lang)}catch{/* Storage is optional. */}
 },[lang])
 useEffect(()=>{
   const timer=setInterval(()=>setDay(hoursIndex(new Date())),30000)
   const observer=new IntersectionObserver(entries=>{
     for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
   },{threshold:.08})
   document.querySelectorAll('.split').forEach(section=>observer.observe(section))
   return ()=>{clearInterval(timer);observer.disconnect()}
 },[])
 return <>
  <a className="skip" href="#main">{t.skip}</a>
  <div id="home"/>
  <Header {...{t,lang,setLang,book}}/>
  <main id="main">
   <section className="hero">
    <div className="shell layout">
     <div className="welcome">
       <div className="label">{t.location}</div>
       <h1>Pelican <em>Kitchen</em></h1>
       <p>{t.intro}</p>
       <a className="cta" href="#menu">{t.menu}<ArrowDown/></a>
     </div>
     <Showcase t={t}/>
     <div className="info">
       <a href={directions} target="_blank" rel="noreferrer"><MapPin/>{address}</a>
       <a href="#contact"><Clock3/>{t.today} {hours[day]}</a>
     </div>
    </div>
   </section>
   <FoodMenu t={t} book={book}/>
   <section id="about">
    <div className="shell split">
      <div className="interior"><img fetchPriority="low" src="/images/room.webp" alt={t.alt} width="1122" height="1402"/></div>
      <div className="story"><div className="label">{t.about}</div>
       <h2>{t.story}</h2><p>{t.storyText}</p><p>{t.family}</p>
       <a className="textlink" href="#contact">{t.visit}<ArrowDown/></a>
      </div>
    </div>
   </section>
   <section id="contact" className="shell split">
    <div><h2>{t.visit}</h2>
     <a className="contact" href={directions} target="_blank" rel="noreferrer"><MapPin/>{address}</a>
     <a className="contact" href={dial}><Phone/>{tel}</a>
     <a className="cta" href={directions} target="_blank" rel="noreferrer">{t.route}<ArrowUpRight/></a>
    </div>
    <Hours t={t} day={day}/>
   </section>
  </main>
  <footer className="shell">
    <Logo/><a className="round" href="#home" aria-label={t.nav[0]}><ArrowUp/></a>
    <div className="credit"><a className="creator-link" href="https://rvngzd.com/" target="_blank" rel="noopener noreferrer">CRAFTED BY RVNGZD ©</a></div>
  </footer>
  <Reservation {...{t,day,dialog}}/>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
