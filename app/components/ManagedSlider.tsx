"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Slide={id:string;eyebrow:string;title:string;highlightedText:string|null;description:string;primaryLabel:string;primaryUrl:string;secondaryLabel:string|null;secondaryUrl:string|null;imageUrl:string;imageAlt:string};

const fallback:Slide[]=[
  {id:"comfort",eyebrow:"İklimlendirmede profesyonel yaklaşım",title:"Evinizde dört mevsim",highlightedText:"kusursuz konfor.",description:"Klima satış, montaj, bakım ve onarım süreçlerinde planlı servis deneyimi.",primaryLabel:"Servis talebi oluştur",primaryUrl:"/servis-randevusu",secondaryLabel:"Hizmetleri keşfet",secondaryUrl:"/hizmetler",imageUrl:"/sliders/guven-klima-konfor.webp",imageAlt:"Klimalı modern yaşam alanı"},
  {id:"appliances",eyebrow:"Beyaz eşyada güvenilir teknik destek",title:"Evinizin ritmi",highlightedText:"kesintiye uğramasın.",description:"Buzdolabı ve beyaz eşya ihtiyaçlarınızda doğru tespit, açık bilgilendirme ve özenli uygulama.",primaryLabel:"Randevu planla",primaryUrl:"/servis-randevusu",secondaryLabel:"Ürünleri incele",secondaryUrl:"/urunler",imageUrl:"/sliders/guven-beyaz-esya.webp",imageAlt:"Buzdolabı bulunan modern mutfak"}
];

function imageSource(url:string){
  if(!url.startsWith("/media/")) return url;
  const api=process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";
  return `${api.replace(/\/v1\/?$/,"")}${url}`;
}
function cleanUrl(url:string|null){
  const routes:Record<string,string>={"#hizmetler":"/hizmetler","#urunler":"/urunler","#hakkimizda":"/kurumsal","#iletisim":"/iletisim"};
  return routes[url??""] ?? url ?? "/";
}

export default function ManagedSlider(){
  const [items,setItems]=useState<Slide[]>(fallback);
  const [active,setActive]=useState(0);
  useEffect(()=>{fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/slides`).then(r=>r.ok?r.json():[]).then((v:Slide[])=>v.length&&setItems(v)).catch(()=>undefined)},[]);
  useEffect(()=>{const timer=setInterval(()=>setActive(v=>(v+1)%items.length),7000);return()=>clearInterval(timer)},[items.length]);
  const slide=items[active%items.length];
  const move=(direction:number)=>setActive(v=>(v+direction+items.length)%items.length);
  return <section className="home-slider" aria-roledescription="carousel" aria-label="Güven Soğutma tanıtımları">
    <div className="home-slide-media" key={slide.id}><img src={imageSource(slide.imageUrl)} onError={event=>{event.currentTarget.onerror=null;event.currentTarget.src=active%2===0?"/sliders/guven-klima-konfor.webp":"/sliders/guven-beyaz-esya.webp"}} alt={slide.imageAlt}/><div className="home-slide-shade"/></div>
    <div className="home-slide-content">
      <p className="slide-eyebrow"><span/> {slide.eyebrow}</p>
      <h1>{slide.title} <em>{slide.highlightedText}</em></h1>
      <p>{slide.description}</p>
      <div className="home-slide-actions"><Link className="button slider-primary" href={cleanUrl(slide.primaryUrl)}>{slide.primaryLabel}<span>→</span></Link>{slide.secondaryLabel&&<Link className="button slider-secondary" href={cleanUrl(slide.secondaryUrl)}>{slide.secondaryLabel}</Link>}</div>
    </div>
    <div className="home-slider-controls">
      <div className="home-slider-dots">{items.map((s,i)=><button key={s.id} className={i===active?"active":""} onClick={()=>setActive(i)} aria-label={`${i+1}. slayta git`}><span/></button>)}</div>
      <div className="home-slider-arrows"><button onClick={()=>move(-1)} aria-label="Önceki slayt">←</button><button onClick={()=>move(1)} aria-label="Sonraki slayt">→</button></div>
    </div>
    <div className="slider-service-note"><small>Güven Soğutma servis standardı</small><strong>Planlı servis, özenli işçilik.</strong></div>
  </section>;
}
