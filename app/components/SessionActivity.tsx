"use client";
import {useEffect} from "react";
const API=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000/v1";
export default function SessionActivity(){useEffect(()=>{let last=0;const touch=()=>{const now=Date.now();if(now-last<60_000)return;last=now;fetch(`${API}/auth/session/touch`,{method:"POST",credentials:"include",keepalive:true}).catch(()=>undefined)};const activity=()=>touch();touch();document.addEventListener("visibilitychange",activity);window.addEventListener("focus",activity);window.addEventListener("pointerdown",activity,{passive:true});return()=>{document.removeEventListener("visibilitychange",activity);window.removeEventListener("focus",activity);window.removeEventListener("pointerdown",activity)}} ,[]);return null}
