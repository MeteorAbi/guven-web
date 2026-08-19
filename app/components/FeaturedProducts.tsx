"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Product={id:string;slug:string;name:string;price:string|null;showPrice:boolean;usageType:string;brand:{name:string}|null;category:{name:string};images:{url:string}[]};

export default function FeaturedProducts({categorySlug}:{categorySlug?:string}){
 const [products,setProducts]=useState<Product[]>([]);
 useEffect(()=>{const load=async()=>{try{const base=new URLSearchParams();if(categorySlug)base.set("category",categorySlug);const featuredQuery=new URLSearchParams(base);featuredQuery.set("featured","true");const featuredResponse=await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/products?${featuredQuery}`),featured:Product[]=featuredResponse.ok?await featuredResponse.json():[];if(featured.length){setProducts(featured.slice(0,4));return}const response=await fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/products?${base}`),data:Product[]=response.ok?await response.json():[];setProducts(data.slice(0,4))}catch{setProducts([])}};load()},[categorySlug]);
 if(!products.length)return null;
 return <section className="catalog-selected"><header><div><p>GÜVEN SOĞUTMA SEÇKİSİ</p><h2>Sizin için seçtiklerimiz</h2></div><span>Teknik ekibimizin öne çıkardığı, satışa hazır ürünler.</span></header><div>{products.map(product=><article key={product.id}><Link href={`/urun/${product.slug}`}><div>{product.images[0]&&<img src={product.images[0].url} alt={product.name}/>}<small>{product.usageType==='NEW'?'Sıfır':product.usageType==='USED'?'İkinci el':'Yenilenmiş'}</small></div><p>{product.brand?.name??product.category.name}</p><h3>{product.name}</h3><strong>{product.showPrice&&product.price?`${Number(product.price).toLocaleString('tr-TR')} ₺`:'Fiyat bilgisi alın'}</strong><b>Ürünü incele <i>→</i></b></Link></article>)}</div></section>
}
