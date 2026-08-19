"use client";
import { useMemo, useState } from "react";

export type Work={id:string;title:string;summary:string;serviceType:string;locationLabel:string|null;completedAt:string;featured:boolean;images:{id:string;url:string;altText:string|null}[]};

export default function InstallationPortfolio({items}:{items:Work[]}){
 const [filter,setFilter]=useState("Tümü"),[limit,setLimit]=useState(12),[active,setActive]=useState<{work:Work;index:number}|null>(null);
 const types=useMemo(()=>["Tümü",...Array.from(new Set(items.map(item=>item.serviceType)))],[items]);
 const filtered=filter==="Tümü"?items:items.filter(item=>item.serviceType===filter),visible=filtered.slice(0,limit);
 const featuredUnits=visible[0]?.featured?3:0,missingUnits=(3-((visible.length+featuredUnits)%3))%3;
 return <>
  <section className="portfolio-controls" aria-label="Kurulum filtreleri"><div>{types.map(type=><button key={type} className={filter===type?"active":""} onClick={()=>{setFilter(type);setLimit(12)}}>{type}</button>)}</div><span>{filtered.length} çalışma</span></section>
  <section className="portfolio-grid">{visible.map((item,index)=>{const classes=[item.featured&&index===0?"portfolio-featured":"",index===visible.length-1&&missingUnits===1?"portfolio-fill-two":"",index===visible.length-1&&missingUnits===2?"portfolio-fill-three":""].filter(Boolean).join(" ");return <article key={item.id} className={classes} onClick={()=>setActive({work:item,index:0})} tabIndex={0} onKeyDown={event=>event.key==="Enter"&&setActive({work:item,index:0})}>
   <img src={item.images[0]?.url} alt={item.images[0]?.altText||item.title} loading={index<4?"eager":"lazy"}/><div className="portfolio-shade"><span>{item.serviceType}{item.locationLabel&&` · ${item.locationLabel}`}</span><h2>{item.title}</h2><p>{item.images.length>1?`${item.images.length} fotoğrafı görüntüle`:"Çalışmayı görüntüle"}</p></div>
  </article>})}</section>
  {visible.length<filtered.length&&<div className="portfolio-more"><button onClick={()=>setLimit(value=>value+12)}>Daha fazla çalışma göster</button></div>}
  {active&&<div className="portfolio-lightbox" role="dialog" aria-modal="true" onMouseDown={event=>event.target===event.currentTarget&&setActive(null)}><button className="portfolio-close" onClick={()=>setActive(null)} aria-label="Kapat">×</button><div className="portfolio-lightbox-media"><img src={active.work.images[active.index].url} alt={active.work.images[active.index].altText||active.work.title}/>{active.work.images.length>1&&<><button className="portfolio-prev" onClick={()=>setActive({...active,index:(active.index-1+active.work.images.length)%active.work.images.length})}>‹</button><button className="portfolio-next" onClick={()=>setActive({...active,index:(active.index+1)%active.work.images.length})}>›</button></>}</div><aside><small>{active.work.serviceType}{active.work.locationLabel&&` · ${active.work.locationLabel}`}</small><h2>{active.work.title}</h2><p>{active.work.summary}</p><span>{active.index+1} / {active.work.images.length}</span><div>{active.work.images.map((image,index)=><button key={image.id} className={index===active.index?"active":""} onClick={()=>setActive({...active,index})}><img src={image.url} alt=""/></button>)}</div></aside></div>}
 </>
}
