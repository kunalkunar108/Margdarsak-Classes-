import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, AdmissionCTA } from "@/components/sections";
import { courses } from "@/data/site";
export const metadata: Metadata = { title: "Courses | Classes 9 to 12", description: "Explore academic coaching for Classes 9, 10, 11 and 12 at Margdarsak Classes, Dumka." };
export default function CoursesPage() { return <><PageHero eyebrow="ACADEMIC PROGRAMMES" title="Find the right path for your class." text="Structured academic coaching for students from Class 9 to Class 12, with JAC and CBSE curriculum support."/><section className="section"><div className="container course-grid course-grid-page">{courses.map((c,i)=><Link className="course-card" href={`/courses/${c.slug}`} key={c.slug}><div className="course-image"><img src={c.image} alt={c.title+" learning"}/><span className="course-index">0{i+1}</span><span className="course-arrow"><ArrowRight/></span></div><div className="course-content"><span className="eyebrow">{c.eyebrow}</span><h3>{c.title}</h3><p>{c.description}</p><span className="text-link">View course details <ArrowRight size={15}/></span></div></Link>)}</div></section><AdmissionCTA/></>; }
