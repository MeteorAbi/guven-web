import type { Metadata } from "next";
import { Geist, Michroma } from "next/font/google";
import "./globals.css";
import SessionActivity from "./components/SessionActivity";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const michroma = Michroma({ variable: "--font-michroma", weight: "400", subsets: ["latin"] });
export const metadata: Metadata = { title:{default:"Güven Soğutma | Satış ve Teknik Servis",template:"%s | Güven Soğutma"},description:"Klima, buzdolabı ve soğutma sistemleri için satış, bakım, montaj ve profesyonel teknik servis.",icons:{icon:"/guven-sogutma-logo-512.png",apple:"/guven-sogutma-logo-512.png"} };
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="tr"><body className={`${geist.variable} ${michroma.variable}`}><SessionActivity/>{children}</body></html>}
