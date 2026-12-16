"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/travel-coordination", "/services/inbox-workflow-support", "/services/meeting-coordination", "/services/vendor-administration", "/services/records-administration", "/services/project-administration", "/services/customer-administration", "/services/executive-administration"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
