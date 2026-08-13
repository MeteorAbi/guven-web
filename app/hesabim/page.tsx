"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ProfilePanel, { type ProfileUser as User } from "./ProfilePanel";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/v1";

export default function Account() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await fetch(`${API}/auth/customer/logout`, { method: "POST", credentials: "include" });
    } finally {
      router.replace("/");
      router.refresh();
    }
  }

  useEffect(() => {
    fetch(`${API}/auth/customer/me`, { credentials: "include" })
      .then((response) => {
        if (response.status === 401) {
          router.replace("/");
          return null;
        }
        return response.json();
      })
      .then((value) => value && setUser(value.user));
  }, [router]);

  return (
    <main className="premium-account-page account-refined">
      <SiteHeader />
      {!user ? (
        <section className="account-premium-loading"><div /><p>Hesabınız hazırlanıyor…</p></section>
      ) : (
        <>
          <section className="account-refined-hero">
            <div className="account-refined-copy">
              <p><i /> MÜŞTERİ MERKEZİ</p>
              <h1>Hoş geldiniz,<br /><em>{user.firstName || user.name.split(" ")[0]}.</em></h1>
              <span>Servis bilgilerinizi ve kişisel seçkinizi yalın, güvenli ve düzenli bir alanda yönetin.</span>
            </div>
            <div className="account-identity">
              <div className="account-identity-top">
                <div className="account-avatar">{user.name.charAt(0).toLocaleUpperCase("tr-TR")}</div>
                <span>AKTİF MÜŞTERİ HESABI</span>
              </div>
              <strong>{user.name}</strong>
              <p>{user.serviceArea?.name ? `${user.serviceArea.name} hizmet bölgesi` : "Hizmet bölgenizi profilinizden belirleyin"}</p>
              <div><span>{user.email}</span><span>{user.phone || "Telefon eklenmedi"}</span></div>
            </div>
          </section>

          <section className="account-refined-content">
            <header className="account-section-heading">
              <div><p>HESAP MERKEZİ</p><h2>İşlemleriniz</h2></div>
              <span>İhtiyacınız olan alanlara doğrudan ulaşın.</span>
            </header>

            <div className="account-refined-actions">
              <Link href="/servis-randevusu" className="account-refined-action primary">
                <small>01 / SERVİS</small>
                <span className="account-action-mark">↗</span>
                <div><h3>Randevularım</h3><p>Aktif servis talebinizi görüntüleyin veya yeni bir servis planlayın.</p></div>
                <b>Randevuları görüntüle <i>→</i></b>
              </Link>
              <Link href="/hesabim/favoriler" className="account-refined-action">
                <small>02 / KİŞİSEL SEÇKİ</small>
                <span className="account-action-mark">♡</span>
                <div><h3>Favori ürünlerim</h3><p>İncelemek üzere ayırdığınız ürünlere yeniden göz atın.</p></div>
                <b>Favorileri görüntüle <i>→</i></b>
              </Link>
            </div>

            <ProfilePanel user={user} onSaved={setUser} />
            <div className="account-signout-row">
              <div><small>OTURUM YÖNETİMİ</small><p>Bu cihazdaki müşteri oturumunuzu güvenle sonlandırın.</p></div>
              <button type="button" onClick={signOut} disabled={signingOut}><span>{signingOut ? "Oturum kapatılıyor…" : "Hesabımdan çıkış yap"}</span><b>→</b></button>
            </div>
          </section>
        </>
      )}
      <SiteFooter />
    </main>
  );
}
