import type { Metadata } from "next";
import "./globals.css";
import { Footer, Navbar, WhatsAppFloat } from "@/components/site";
export const metadata: Metadata = { title: { default: "Margdarsak Classes | Academic Coaching in Dumka", template: "%s | Margdarsak Classes" }, description: "Academic coaching for Classes 9 to 12 following JAC and CBSE curricula in Dumka, Jharkhand. Established in 2016.", keywords: ["Margdarsak Classes", "coaching in Dumka", "JAC coaching Dumka", "CBSE coaching Dumka"], openGraph: { title: "Margdarsak Classes | Dumka", description: "Your journey towards academic excellence starts here.", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Navbar/><main>{children}</main><Footer/><WhatsAppFloat/></body></html>; }
