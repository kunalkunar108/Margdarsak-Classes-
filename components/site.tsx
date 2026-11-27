"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, GraduationCap, Menu, Phone, X } from "lucide-react";
import { institute } from "@/data/site";
const nav = [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Courses", href: "/courses", children: true }, { label: "Gallery", href: "/gallery" }, { label: "Contact", href: "/contact" }];
export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-wrap">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><GraduationCap size={25}/></span><span><strong>MARGDARSAK</strong><small>CLASSES · DUMKA</small></span></Link>
    <nav className="desktop-nav">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}{item.children && <ChevronDown size={13}/>}</Link>)}</nav>
    <a className="button button-primary nav-cta" href={`https://wa.me/${institute.phone.slice(1)}?text=${encodeURIComponent("Hello, I would like to enquire about courses at Margdarsak Classes.")}`} target="_blank" rel="noreferrer">Enquire now <ArrowRight size={16}/></a>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
  </div>{open && <nav className="mobile-nav">{nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<a href={`https://wa.me/${institute.phone.slice(1)}`} target="_blank" rel="noreferrer">WhatsApp enquiry</a></nav>}</header>;
}
export function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><Link href="/" className="brand brand-light"><span className="brand-mark"><GraduationCap size={25}/></span><span><strong>MARGDARSAK</strong><small>CLASSES · DUMKA</small></span></Link><p className="footer-about">Helping students build strong foundations through structured academic coaching and personal guidance.</p></div><div><h4>Explore</h4><Link href="/about">About us</Link><Link href="/courses">Our courses</Link><Link href="/gallery">Gallery</Link><Link href="/contact">Contact</Link></div><div><h4>Courses</h4>{institute.classes.map(c => <Link key={c} href={`/courses/${c.toLowerCase().replace(" ","-")}`}>{c}</Link>)}</div><div><h4>Get in touch</h4><p>{institute.address}</p><a href={`tel:${institute.phone}`}>{institute.displayPhone}</a><p>{institute.hours}</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Margdarsak Classes. All rights reserved.</span><span>Website demo by <a href="https://curakart.com" target="_blank" rel="noreferrer">CURAKART Technologies</a></span></div></footer>;
}
export function WhatsAppFloat() { return <a className="whatsapp-float" href={`https://wa.me/${institute.phone.slice(1)}?text=${encodeURIComponent("Hello Margdarsak Classes, I would like to know more about admissions.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Phone size={20}/></a>; }
