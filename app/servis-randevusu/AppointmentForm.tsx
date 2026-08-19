"use client";
import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Service={id:string;name:string};type Area={id:string;name:string};
type Customer={name:string;email:string;phone:string|null;address:string|null;serviceAreaId:string|null};
type Appointment={id:string;appointmentNumber:string;status:string;createdAt:string;description:string;addressSnapshot:{fullAddress?:string};service:{name:string};serviceArea:{name:string}};
const API=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000/v1";

export default function AppointmentForm(){
 const searchParams=useSearchParams();
 const[services,setServices]=useState<Service[]>([]),[areas,setAreas]=useState<Area[]>([]),[customer,setCustomer]=useState<Customer|null>(null),[appointments,setAppointments]=useState<Appointment[]>([]),[differentAddress,setDifferentAddress]=useState(false),[submitting,setSubmitting]=useState(false),[error,setError]=useState(""),[success,setSuccess]=useState<{appointmentNumber:string}|null>(null);
 useEffect(()=>{Promise.all([fetch(`${API}/public/services`).then(r=>r.json()),fetch(`${API}/public/service-areas`).then(r=>r.json()),fetch(`${API}/auth/customer/me`,{credentials:"include"}).then(r=>r.ok?r.json():null)]).then(([serviceList,areaList,account])=>{setServices(serviceList);setAreas(areaList);setCustomer(account?.user??null);if(account?.user)fetch(`${API}/customer/appointments`,{credentials:"include"}).then(r=>r.ok?r.json():[]).then(setAppointments)}).catch(()=>setError("Form bilgileri şu anda alınamıyor."))},[]);
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setSubmitting(true);setError("");const data=new FormData(event.currentTarget);try{const response=await fetch(`${API}/${customer?"customer":"public"}/appointments`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include",body:JSON.stringify({serviceId:data.get("serviceId"),serviceAreaId:data.get("serviceAreaId"),customerName:data.get("customerName"),phone:data.get("phone"),email:data.get("email")||undefined,address:data.get("address"),deviceModel:data.get("deviceModel")||undefined,description:data.get("description"),privacyAccepted:data.get("privacyAccepted")==="on"})}),result=await response.json().catch(()=>null);if(!response.ok)throw new Error(Array.isArray(result?.message)?result.message.join(" "):result?.message);setSuccess(result);window.scrollTo({top:0,behavior:"smooth"})}catch(cause){setError(cause instanceof Error&&cause.message?cause.message:"Talep oluşturulamadı.")}finally{setSubmitting(false)}}
 if(success)return <section className="service-request-success"><span>✓</span><p>TALEBİNİZ ALINDI</p><h2>Ekibimize ulaştı.</h2><strong>{success.appointmentNumber}</strong><p>Servis ekibimiz talebinizi inceleyerek tarih ve saat planlaması için sizinle iletişime geçecek.</p><Link href="/">Ana sayfaya dön</Link></section>;
 const active=appointments.find(item=>item.status==="PENDING"||item.status==="CONFIRMED");
 if(active)return <section className="service-request-success"><p>AKTİF SERVİS TALEBİNİZ</p><h2>{active.service.name}</h2><strong>{active.appointmentNumber}</strong><p>{active.description}</p><div><span>{active.serviceArea.name}</span><span>{active.status==="CONFIRMED"?"Planlandı":"Ekibimiz değerlendiriyor"}</span></div></section>;
 return <form className="simple-service-form" onSubmit={submit} key={customer?.email??"guest"}><div className="simple-service-form-head"><p>SERVİS TALEP FORMU</p><h2>Size nasıl yardımcı olabiliriz?</h2><span>Bilgilerinizi bırakın, ekibimiz planlama için sizinle iletişime geçsin.</span></div>
  {customer&&<div className="simple-profile-note"><b>✓</b><span><small>KAYITLI HESAP</small><strong>{customer.name}</strong></span></div>}
  <div className="simple-form-grid">
   <label>Ad Soyad<input name="customerName" autoComplete="name" minLength={2} defaultValue={customer?.name??""} required/></label>
   <label>Telefon<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="05XX XXX XX XX" defaultValue={customer?.phone??""} required/></label>
   <label>E-posta <small>İsteğe bağlı</small><input name="email" type="email" autoComplete="email" defaultValue={customer?.email??""}/></label>
   <label>Hizmet<select name="serviceId" required defaultValue=""><option value="" disabled>Hizmet seçin</option>{services.map(service=><option key={service.id} value={service.id}>{service.name}</option>)}</select></label>
   <label>İlçe<select name="serviceAreaId" required defaultValue={customer?.serviceAreaId??""}><option value="" disabled>İlçe seçin</option>{areas.map(area=><option key={area.id} value={area.id}>{area.name}</option>)}</select></label>
   <label>Cihaz marka / model <small>İsteğe bağlı</small><input name="deviceModel" placeholder="Örn. Bosch Serie 4"/></label>
   {customer?.address&&<label className="simple-address-choice wide"><input type="checkbox" checked={differentAddress} onChange={event=>setDifferentAddress(event.target.checked)}/><span>Farklı bir servis adresi kullanacağım</span></label>}
   <label className="wide">Servis adresi<textarea name="address" rows={3} minLength={5} required readOnly={Boolean(customer?.address)&&!differentAddress} defaultValue={differentAddress?"":customer?.address??""} key={differentAddress?"different":"saved"} placeholder="Mahalle, sokak, bina ve daire bilgisi"/></label>
   <label className="wide">Açıklama<textarea name="description" rows={5} minLength={5} maxLength={1000} required defaultValue={searchParams.get("source")==="klima-secici"?`Klima Seçici ön değerlendirmesi: ${searchParams.get("areaM2")??"—"} m², öneri ${searchParams.get("recommendedBtu")??"—"} BTU, ilçe ${searchParams.get("district")??"—"}. Hesaplama no: ${searchParams.get("calculationId")??"—"}.`:""} placeholder="Talebinizi veya cihazdaki sorunu kısaca anlatın."/></label>
  </div>
  <label className="simple-consent"><input name="privacyAccepted" type="checkbox" required/><span>Bilgilerimin servis talebinin karşılanması amacıyla <Link href="/kvkk">KVKK Aydınlatma Metni</Link> kapsamında işlenmesi hakkında bilgilendirildim.</span></label>
  {error&&<p className="appointment-error" role="alert">{error}</p>}<button className="simple-form-submit" disabled={submitting}>{submitting?"Talebiniz iletiliyor…":"Talebi gönder"}<b>→</b></button>
 </form>
}
