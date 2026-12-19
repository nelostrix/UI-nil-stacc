import Link from "next/link";
import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight, ArrowRight, Box, Orbit, Fingerprint, Braces } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import Benchmark from "@/components/Benchmark";
import preview from "@/data/preview.json";
import ArmLab from "@/components/ArmLab";
import { StudioGuide, FieldGuide } from "@/components/StudioGuide";

const tools = [
    { name: "NELO Studio", subtitle: "Engineering workspace", icon: Box, href: "/products#nelo-studio" },
    { name: "RSS", subtitle: "Robot description", icon: Braces, href: "/products/rss" },
    { name: "STACC", subtitle: "Physics simulation", icon: Orbit, href: "/products#stacc" },
    { name: "NIL", subtitle: "AI and evaluation", icon: Fingerprint, href: "/products#nil" },
];

export default function Home() {
    return <>
        <Nav />
        <main className="site">
            <section className="hero">
                <Image src="/arm.webp" alt="" width="1681" height="936" priority className="hero-image" />
                <div className="shell">
                    <div className="hero-copy">
                        <Link className="eyebrow" href="/updates">Studio {preview.version} · What’s new <ArrowUpRight size={14} /></Link>
                        <h1>Build robots<br />that think<span>.</span></h1>
                        <p>Design your robot, simulate its motion and compare controllers in one engineering workspace.</p>
                        <div className="actions">
                            <Link className="pill" href="/downloads">Download Studio <ArrowDownToLine /></Link>
                            <Link href="#lab" className="pill secondary">Try the arm <ArrowRight /></Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className="tool-strip" aria-label="Explore the platform">
                <div className="shell">{tools.map(({ name, subtitle, icon: Icon, href }) =>
                    <Link key={name} href={href}>
                        <Icon size={24} strokeWidth={1.5} />
                        <div>{name}<small>{subtitle}</small></div>
                        <ArrowUpRight size={16} />
                    </Link>)}
                </div>
            </section>
            <StudioGuide />
            <ArmLab />
            <section className="shell section split divided" id="benchmark">
                <div>
                    <div className="eyebrow">Reference experiment</div>
                    <h2>Same arm.<br />Two controllers.</h2>
                    <p>We used 20 positions to choose a controller. With bias correction, the simulated arm held all 80 new targets within 5&nbsp;mm.</p>
                    <p>Select a target to compare position error and settling time.</p>
                    <div className="actions">
                        <a className="text-link" href="/pilot/report.html" target="_blank" rel="noopener">Read the report <ArrowUpRight /></a>
                        <Link className="text-link" href="/guides">Get the data <ArrowRight /></Link>
                    </div>
                </div>
                <Benchmark />
            </section>
            <FieldGuide />
            <LeadForm />
        </main>
        <Footer />
    </>;
}
