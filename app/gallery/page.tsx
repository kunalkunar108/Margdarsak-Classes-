"use client";
import { useState } from "react";
import type { Metadata } from "next";
import { X, ZoomIn } from "lucide-react";
import { PageHero } from "@/components/sections";
import { galleryImages } from "@/data/site";
export default function GalleryPage() { const [selected,setSelected] = useState<number|null>(null); return <><PageHero eyebrow="A GLIMPSE INTO LEARNING" title="A place to learn, grow and connect." text="Explore moments from the world of learning. This demo gallery currently uses illustrative education photography."/><section className="section"><div className="container gallery-full-grid">{galleryImages.map((im,i)=><button className="gallery-full-tile" key={im.src} onClick={()=>setSelected(i)}><img src={im.src} alt={im.alt}/><span>{im.label}<ZoomIn size={17}/></span></button>)}</div><p className="container fine-print">Photography shown is illustrative and is not represented as actual Margdarsak Classes premises, staff or students.</p></section>{selected!==null && <div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setSelected(null)}><button aria-label="Close image" className="lightbox-close"><X/></button><img src={galleryImages[selected].src} alt={galleryImages[selected].alt}/><p>{galleryImages[selected].label}</p></div>}</>; }
