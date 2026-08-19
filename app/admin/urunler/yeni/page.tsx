"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Option = { id:string; name:string };
type Preview = { name:string; url:string };

export default function NewProduct() {
  const router = useRouter();
  const [options,setOptions] = useState<{categories:Option[];brands:Option[]}>({categories:[],brands:[]});
  const [previews,setPreviews] = useState<Preview[]>([]);
  const [error,setError] = useState("");
  const [saving,setSaving] = useState(false);

  useEffect(()=>{ fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/catalog-options`).then(r=>r.json()).then(setOptions); },[]);
  useEffect(()=>()=>previews.forEach(item=>URL.revokeObjectURL(item.url)),[previews]);
  useEffect(()=>{const name=document.querySelector<HTMLInputElement>('input[name="name"]');const slug=document.querySelector<HTMLInputElement>('input[name="slug"]');if(!name||!slug)return;const create=()=>{if(!slug.dataset.edited)slug.value=productSlug(name.value)};const edited=()=>{slug.dataset.edited='true';slug.value=productSlug(slug.value)};name.addEventListener('input',create);slug.addEventListener('input',edited);return()=>{name.removeEventListener('input',create);slug.removeEventListener('input',edited)}},[]);

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const form = new FormData(event.currentTarget);
    for (const name of ['showPrice','featured','warrantyAvailable','maintenanceDone','tested','installationAvailable']) form.set(name, form.get(name)==='on' ? 'true' : 'false');
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/products`,{method:'POST',credentials:'include',body:form});
      if (response.status===401) { router.replace('/admin/giris'); return; }
      const result = await response.json().catch(()=>null);
      if (!response.ok) throw new Error(Array.isArray(result?.message)?result.message.join(' '):result?.message);
      router.push('/admin/urunler');
    } catch (cause) {
      setError(cause instanceof Error&&cause.message?cause.message:'Ürün kaydedilemedi. Bilgileri ve fotoğrafları kontrol edin.');
    } finally { setSaving(false); }
  }

  function selectImages(files:FileList|null) {
    previews.forEach(item=>URL.revokeObjectURL(item.url));
    setPreviews(Array.from(files??[]).slice(0,8).map(file=>({name:file.name,url:URL.createObjectURL(file)})));
  }

  function productSlug(value:string) {
    return value.trim().toLocaleLowerCase('tr-TR').replaceAll('ı','i').replaceAll('ğ','g').replaceAll('ü','u').replaceAll('ş','s').replaceAll('ö','o').replaceAll('ç','c').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,90);
  }

  return <main className="admin-form-page"><header><Link href="/admin/urunler">← Ürünlere dön</Link><div><span>Fotoğraflar otomatik WebP’ye dönüştürülür</span><button form="product-form" className="button primary" disabled={saving}>{saving?'İşleniyor…':'Ürünü kaydet'}</button></div></header><section><p className="eyebrow">Ürün yönetimi</p><h1>Yeni ürün ekle</h1><form id="product-form" onSubmit={submit}><div className="form-card product-image-card"><div className="product-card-heading"><div><h2>Ürün fotoğrafları</h2><p>İlk fotoğraf kapak görseli olur. En fazla 8 görsel yükleyebilirsiniz.</p></div><span>{previews.length}/8</span></div><label className="upload-field product-upload"><input name="images" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple required onChange={e=>selectImages(e.currentTarget.files)}/><strong>{previews.length?'Fotoğrafları değiştirmek için dokunun':'Bilgisayardan veya telefondan fotoğraf seçin'}</strong><small>JPG, PNG, WebP veya HEIC · Görsel başına en fazla 12 MB</small></label>{previews.length>0&&<div className="product-image-previews">{previews.map((item,index)=><figure key={item.url}><img src={item.url} alt=""/><figcaption>{index===0?'Kapak':`${index+1}. görsel`}</figcaption></figure>)}</div>}</div><div className="form-card"><h2>Temel bilgiler</h2><div className="form-grid"><label>Ürün adı<input name="name" required minLength={3}/></label><label>URL slug<input name="slug" required minLength={3} placeholder="daikin-sensira-12000-btu"/></label><label>Kategori<select name="categoryId" required><option value="">Seçin</option>{options.categories.map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select></label><label>Marka<select name="brandId"><option value="">Markasız</option>{options.brands.map(o=><option key={o.id} value={o.id}>{o.name}</option>)}</select></label><label>Model<input name="model"/></label><label>Fiyat (TRY)<input name="price" type="number" min="0" step="0.01"/></label><label>BTU kapasitesi<input name="btu" type="number" min="0" placeholder="12000"/></label><label>Garanti süresi (ay)<input name="warrantyDurationMonths" type="number" min="0" placeholder="24"/></label></div><label>Açıklama<textarea name="description" required minLength={10} rows={5}/></label></div><div className="form-card"><h2>Durum ve yayın</h2><div className="form-grid"><label>Kullanım tipi<select name="usageType"><option value="NEW">Sıfır</option><option value="USED">İkinci el</option><option value="REFURBISHED">Yenilenmiş</option></select></label><label>Fiziksel durum<select name="physicalCondition"><option value="LIKE_NEW">Yeni gibi</option><option value="VERY_GOOD">Çok iyi</option><option value="GOOD">İyi</option><option value="FAIR">Kullanılmış</option></select></label><label>Yayın durumu<select name="publicationStatus"><option value="DRAFT">Taslak</option><option value="PUBLISHED">Yayınla</option></select></label></div><div className="checks">{[['showPrice','Fiyatı göster'],['featured','Öne çıkar'],['warrantyAvailable','Garanti var'],['maintenanceDone','Bakımı yapıldı'],['tested','Kontrol edildi'],['installationAvailable','Montaj desteği']].map(([name,label])=><label key={name}><input name={name} type="checkbox" defaultChecked={name==='showPrice'}/>{label}</label>)}</div></div>{error&&<p className="form-error" role="alert">{error}</p>}</form></section></main>;
}
