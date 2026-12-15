import { ArrowRight, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import reference from "@/data/arm-reference.json";
import Link from "next/link";
import Nav from "@/components/Nav";

function RobotIcon({ type }: { type: string }) {
    const icons: Record<string, React.ReactNode> = {
        arm: (
            <svg viewBox="0 0 80 80" className="w-full h-full">
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <rect x="30" y="55" width="20" height="15" rx="3" />
                    <line x1="40" y1="55" x2="40" y2="40" />
                    <line x1="40" y1="40" x2="55" y2="25" />
                    <line x1="55" y1="25" x2="65" y2="15" />
                    <circle cx="40" cy="40" r="3" fill="currentColor" />
                    <circle cx="55" cy="25" r="3" fill="currentColor" />
                    <circle cx="65" cy="15" r="2" fill="currentColor" />
                    <line x1="63" y1="13" x2="68" y2="10" />
                    <line x1="63" y1="17" x2="68" y2="20" />
                </g>
            </svg>
        ),
        rover: (
            <svg viewBox="0 0 80 80" className="w-full h-full">
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <rect x="15" y="30" width="50" height="25" rx="5" />
                    <circle cx="25" cy="60" r="7" />
                    <circle cx="55" cy="60" r="7" />
                    <line x1="30" y1="30" x2="35" y2="18" />
                    <circle cx="35" cy="15" r="4" />
                    <rect
                        x="20"
                        y="35"
                        width="8"
                        height="5"
                        rx="1"
                        opacity="0.5"
                    />
                    <rect
                        x="52"
                        y="35"
                        width="8"
                        height="5"
                        rx="1"
                        opacity="0.5"
                    />
                </g>
            </svg>
        ),
        drone: (
            <svg viewBox="0 0 80 80" className="w-full h-full">
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <rect x="30" y="35" width="20" height="12" rx="3" />
                    <line x1="30" y1="40" x2="15" y2="32" />
                    <line x1="50" y1="40" x2="65" y2="32" />
                    <line x1="30" y1="42" x2="15" y2="50" />
                    <line x1="50" y1="42" x2="65" y2="50" />
                    <circle cx="15" cy="32" r="8" strokeDasharray="3 2" />
                    <circle cx="65" cy="32" r="8" strokeDasharray="3 2" />
                    <circle cx="15" cy="50" r="8" strokeDasharray="3 2" />
                    <circle cx="65" cy="50" r="8" strokeDasharray="3 2" />
                </g>
            </svg>
        ),
        humanoid: (
            <svg viewBox="0 0 80 80" className="w-full h-full">
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <circle cx="40" cy="15" r="8" />
                    <circle cx="37" cy="13" r="2" fill="currentColor" />
                    <circle cx="43" cy="13" r="2" fill="currentColor" />
                    <line x1="40" y1="23" x2="40" y2="48" />
                    <rect x="32" y="28" width="16" height="20" rx="4" />
                    <line x1="32" y1="33" x2="18" y2="42" />
                    <line x1="48" y1="33" x2="62" y2="42" />
                    <line x1="36" y1="48" x2="30" y2="68" />
                    <line x1="44" y1="48" x2="50" y2="68" />
                </g>
            </svg>
        ),
        warehouse: (
            <svg viewBox="0 0 80 80" className="w-full h-full">
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <rect x="10" y="50" width="60" height="20" rx="3" />
                    <circle cx="22" cy="73" r="5" />
                    <circle cx="58" cy="73" r="5" />
                    <rect
                        x="20"
                        y="20"
                        width="40"
                        height="30"
                        rx="2"
                        strokeDasharray="4 2"
                    />
                    <rect
                        x="25"
                        y="25"
                        width="12"
                        height="10"
                        rx="1"
                        opacity="0.5"
                    />
                    <rect
                        x="42"
                        y="25"
                        width="12"
                        height="10"
                        rx="1"
                        opacity="0.5"
                    />
                    <line x1="40" y1="55" x2="40" y2="65" />
                </g>
            </svg>
        ),
        lab: (
            <svg viewBox="0 0 80 80" className="w-full h-full">
                <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    <rect x="25" y="10" width="30" height="40" rx="5" />
                    <circle cx="35" cy="25" r="4" fill="currentColor" />
                    <circle cx="45" cy="25" r="4" fill="currentColor" />
                    <line x1="35" y1="35" x2="45" y2="35" />
                    <line x1="25" y1="50" x2="15" y2="65" />
                    <line x1="55" y1="50" x2="65" y2="65" />
                    <rect
                        x="20"
                        y="55"
                        width="40"
                        height="3"
                        rx="1"
                        opacity="0.3"
                    />
                    <line x1="40" y1="10" x2="40" y2="3" />
                    <circle cx="40" cy="3" r="2" fill="currentColor" />
                </g>
            </svg>
        ),
    };
    return icons[type] || null;
}

export const metadata = { title: "Use cases" };

const examples = [
    ["arm", "Manufacturing", "Compare how accurately an arm holds each position along an assembly line. Flag the stations that need a different fixture or reach."],
    ["rover", "Mobile robots", "Change wheel spacing and sensor placement in a rover model. Compare how the design fits a tight turn."],
    ["drone", "Aerial robotics", "Explore rotor placement and body geometry in a multirotor model before choosing a frame."],
    ["humanoid", "Humanoid research", "Model a chain of leg joints. Check how segment length changes the foot positions a joint can reach."],
    ["warehouse", "Warehousing", "Map shelf positions to a fixed arm’s working area. Identify bins outside its reach before laying out a cell."],
    ["lab", "Research and education", "Give students the same model and a separate set of test positions. Compare controllers on a repeatable experiment."],
];

const modes = [{ id: "pd", label: "Standard PD" }, { id: "bias", label: "Bias-corrected PD" }] as const;

export default function UseCases() {
    return <>
        <Nav />
        <main className="site">
            <div className="shell">
                <header className="intro split">
                    <div>
                        <div className="eyebrow">Arm simulation</div>
                        <h1>Will it hold<br />position<span>?</span></h1>
                        <p>One simulated arm, two controllers and 80 unseen positions. Each point had to stay within 5 mm of its target for 100 milliseconds.</p>
                        <div className="actions">
                            <Link href="/#benchmark" className="pill">Explore results <ArrowRight /></Link>
                            <a href="/pilot/report.html" className="text-link">Full report <ArrowUpRight /></a>
                        </div>
                    </div>
                    <figure className="scoreboard">
                        <figcaption className="eyebrow">Targets passed · MuJoCo</figcaption>
                        {modes.map(({id, label}) =>
                            <div key={id}>
                                <div className="market-line">{label}<strong>{reference.points.filter(p => p[id].pass).length} / {reference.points.length}</strong></div>
                                <div className="matrix" aria-hidden="true">{reference.points.map((p,i) => <i key={i} data-pass={p[id].pass}/>)}</div>
                            </div>)}
                    </figure>
                </header>
                <section className="section divided">
                    <div className="eyebrow">Use cases</div>
                    <h2>Experiments to try.</h2>
                    <div className="examples">{examples.map(([key, title, body]) =>
                        <article key={key}><div aria-hidden="true"><RobotIcon type={key}/></div><h3>{title}</h3><p>{body}</p></article>)}</div>
                </section>
            </div>
            <LeadForm />
        </main>
        <Footer />
    </>;
}
