"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Service = { id: string; name: string; description: string; estimatedDurationMinutes: number; bufferMinutes: number };
type Area = { id: string; name: string };
type Slot = { startAt: string; label: string; availableTeams: number };
type Customer = { name: string; email: string; phone: string | null; address: string | null; serviceAreaId: string | null; serviceArea: { name: string } | null };
type Appointment = { id:string; appointmentNumber:string; status:string; startAt:string; createdAt:string; description:string; deviceModel:string|null; addressSnapshot:{fullAddress?:string}; service:{name:string}; serviceArea:{name:string} };

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

export default function AppointmentForm() {
  const [services, setServices] = useState<Service[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selected, setSelected] = useState("");
  const [differentAddress, setDifferentAddress] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{ appointmentNumber: string } | null>(null);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/public/services`).then((response) => response.json()),
      fetch(`${API}/public/service-areas`).then((response) => response.json()),
      fetch(`${API}/auth/customer/me`, { credentials: "include" }).then((response) => response.ok ? response.json() : null),
    ]).then(([serviceList, areaList, account]) => {
      setServices(serviceList);
      setAreas(areaList);
      setCustomer(account?.user ?? null);
      if(account?.user) fetch(`${API}/customer/appointments`,{credentials:"include"}).then(response=>response.ok?response.json():[]).then(setAppointments);
      if (serviceList[0]) setServiceId(serviceList[0].id);
    }).catch(() => setError("Hizmet bilgileri şu anda alınamıyor."));
  }, []);

  useEffect(() => {
    if (!serviceId || !date) {
      setSlots([]);
      return;
    }
    setLoadingSlots(true);
    setSelected("");
    fetch(`${API}/public/availability?serviceId=${serviceId}&date=${date}`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((value) => setSlots(value.slots ?? []))
      .catch(() => setSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [serviceId, date]);

  const selectedService = useMemo(() => services.find((service) => service.id === serviceId), [services, serviceId]);
  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) {
      setError("Uygun bir servis saati seçin.");
      return;
    }
    setSubmitting(true);
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${API}/${customer ? "customer" : "public"}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          serviceId,
          serviceAreaId: data.get("serviceAreaId"),
          startAt: selected,
          customerName: data.get("customerName"),
          phone: data.get("phone"),
          email: data.get("email") || undefined,
          address: data.get("address"),
          deviceModel: data.get("deviceModel") || undefined,
          description: data.get("description"),
          privacyAccepted: data.get("privacyAccepted") === "on",
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(Array.isArray(result?.message) ? result.message.join(" ") : result?.message);
      setSuccess(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (cause) {
      setError(cause instanceof Error && cause.message ? cause.message : "Talep oluşturulamadı.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) return <section className="appointment-success"><span>✓</span><p>TALEBİNİZ ALINDI</p><h1>Planlama ekibimize ulaştı.</h1><strong>{success.appointmentNumber}</strong><p>Talebiniz onay bekliyor. Ekibimiz uygunluğu kontrol ettikten sonra sizinle iletişime geçecek.</p><Link href="/">Ana sayfaya dön →</Link></section>;

  const activeAppointment=appointments.find(item=>item.status==="PENDING"||item.status==="CONFIRMED");
  if(activeAppointment)return <section className="customer-appointments"><header><p>RANDEVULARIM</p><h2>Servis süreciniz</h2><span>Aktif servis talebinizin güncel bilgilerini buradan takip edebilirsiniz.</span></header><article className="active-appointment-card"><div className="appointment-card-head"><div><small>TALEP NUMARASI</small><strong>{activeAppointment.appointmentNumber}</strong></div><span className={`appointment-status ${activeAppointment.status.toLowerCase()}`}>{activeAppointment.status==="CONFIRMED"?"Randevunuz onaylandı":"Planlama aşamasında"}</span></div><div className="appointment-card-service"><small>HİZMET</small><h3>{activeAppointment.service.name}</h3><p>{activeAppointment.description}</p></div><div className="appointment-card-details"><div><small>TARİH VE SAAT</small><strong>{new Intl.DateTimeFormat("tr-TR",{dateStyle:"long",timeStyle:"short",timeZone:"Europe/Istanbul"}).format(new Date(activeAppointment.startAt))}</strong></div><div><small>HİZMET BÖLGESİ</small><strong>{activeAppointment.serviceArea.name}</strong></div><div><small>SERVİS ADRESİ</small><strong>{activeAppointment.addressSnapshot?.fullAddress||"Adres bilgisi"}</strong></div></div><footer><span>{activeAppointment.status==="CONFIRMED"?"Servis ekibimiz belirtilen zamanda adresinizde olacaktır.":"Ekibimiz talebinizi değerlendiriyor. Randevunuz kesinleştiğinde sizinle iletişime geçeceğiz."}</span></footer></article>{appointments.length>1&&<div className="appointment-history"><h3>Önceki talepleriniz</h3>{appointments.filter(item=>item.id!==activeAppointment.id).map(item=><div key={item.id}><span>{item.appointmentNumber}</span><strong>{item.service.name}</strong><small>{new Date(item.startAt).toLocaleDateString("tr-TR")}</small></div>)}</div>}</section>;

  return <form className="appointment-premium-form" onSubmit={submit} key={customer?.email ?? "guest"}>
    <section>
      <div className="appointment-section-title"><span>01</span><div><small>HİZMET SEÇİMİ</small><h2>İhtiyacınızı belirleyin</h2></div></div>
      <div className="appointment-service-grid">{services.map((service) => <button key={service.id} type="button" className={serviceId === service.id ? "active" : ""} onClick={() => setServiceId(service.id)}><i /><strong>{service.name}</strong><span>{service.description}</span><small>Yaklaşık {service.estimatedDurationMinutes} dk</small></button>)}</div>
    </section>
    <section>
      <div className="appointment-section-title"><span>02</span><div><small>UYGUNLUK</small><h2>Gün ve saat seçin</h2></div></div>
      <div className="appointment-date-row"><label>Tercih edilen gün<input type="date" min={minDate} value={date} onChange={(event) => setDate(event.target.value)} required /></label>{selectedService && <div><small>SERVİS PLANI</small><strong>{selectedService.estimatedDurationMinutes} dk işlem</strong><span>+ {selectedService.bufferMinutes} dk yol/ara</span></div>}</div>
      <div className="appointment-slots" aria-live="polite">{!date ? <p>Boş saatleri görmek için gün seçin.</p> : loadingSlots ? <p>Uygun saatler kontrol ediliyor…</p> : !slots.length ? <p>Bu gün için uygun saat bulunmuyor. Başka bir gün seçebilirsiniz.</p> : slots.map((slot) => <button type="button" key={slot.startAt} className={selected === slot.startAt ? "active" : ""} onClick={() => setSelected(slot.startAt)}><strong>{slot.label}</strong><small>Uygun</small></button>)}</div>
    </section>
    <section>
      <div className="appointment-section-title"><span>03</span><div><small>İLETİŞİM VE ADRES</small><h2>Servis bilgilerini tamamlayın</h2></div></div>
      {customer && <div className="appointment-saved-profile"><div><span>✓</span><p><small>KAYITLI HESAP BİLGİLERİNİZ</small><strong>{customer.name}</strong></p></div></div>}
      <div className="appointment-fields">
        <label>Ad Soyad<input name="customerName" autoComplete="name" minLength={2} defaultValue={customer?.name ?? ""} required /></label>
        <label>Telefon<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="05XX XXX XX XX" defaultValue={customer?.phone ?? ""} required /></label>
        <label>E-posta <small>İsteğe bağlı</small><input name="email" type="email" inputMode="email" autoComplete="email" defaultValue={customer?.email ?? ""} /></label>
        <label>Hizmet bölgesi<select name="serviceAreaId" required defaultValue={customer?.serviceAreaId ?? ""}><option value="" disabled>İlçe seçin</option>{areas.map((area) => <option key={area.id} value={area.id}>{area.name}</option>)}</select></label>
        {customer?.address && <label className="appointment-address-choice wide"><input type="checkbox" checked={differentAddress} onChange={(event) => setDifferentAddress(event.target.checked)} /><span><strong>Farklı bir servis adresi belirtmek istiyorum</strong><small>Bu seçim yalnızca oluşturacağınız servis talebinde kullanılır.</small></span></label>}
        <label className="wide">{differentAddress ? "Bu talep için servis adresi" : "Kayıtlı servis adresi"}<textarea name="address" rows={3} minLength={5} required readOnly={Boolean(customer?.address) && !differentAddress} defaultValue={differentAddress ? "" : customer?.address ?? ""} key={differentAddress ? "alternate-address" : "saved-address"} placeholder="Mahalle, sokak, bina ve daire bilgisi" />{customer?.address && !differentAddress && <small className="saved-address-note">Hesabınızdaki kayıtlı adres kullanılacak.</small>}</label>
        <label>Cihaz marka / model <small>İsteğe bağlı</small><input name="deviceModel" placeholder="Örn. Bosch Serie 4" /></label>
        <label className="wide">Arıza veya talep açıklaması<textarea name="description" rows={4} minLength={5} required placeholder="Cihazdaki durumu veya kurulum ihtiyacını kısaca açıklayın." /></label>
      </div>
      <label className="appointment-consent"><input name="privacyAccepted" type="checkbox" required /><span>Servis talebimin oluşturulması için bilgilerimin <Link href="/kvkk" target="_blank">KVKK Aydınlatma Metni</Link> kapsamında işlenmesi hakkında bilgilendirildim.</span></label>
      {error && <p className="appointment-error" role="alert">{error}</p>}
      <button className="appointment-submit" disabled={submitting}><span>{submitting ? "Talep oluşturuluyor…" : "Servis talebi oluştur"}</span><b>→</b></button>
      <p className="appointment-pending-note">Talebiniz planlama ekibimize iletilir. Randevu saatiniz, ekibimizin kısa değerlendirmesinin ardından sizinle iletişime geçilerek kesinleştirilir.</p>
    </section>
  </form>;
}
