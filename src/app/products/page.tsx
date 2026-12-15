import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, Orbit, Fingerprint, Terminal } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";
import CodeWindow from "@/components/CodeWindow";

export const metadata = {
    title: "Products",
    description: "See how NELO Studio, RSS, STACC and NIL work together to test a robot arm in simulation.",
};

const arm = `robot arm_6dof {
    body {
        shape: box;
        material: aluminum;
        color: "#1e293b";
    }

    arm main {
        joints: 6;
        actuator: servo;
        reach: 900mm;
    }

    gripper {
        type: parallel;
        fingers: 2;
    }
}`;

const products = [
    { id: "rss", icon: Braces, name: "RSS", title: "Describe the arm", body: "Write the joint count, actuator type and reach in a text file. Review changes in version control and generate a robot model from the same source.", href: "/products/rss", label: "Read the language guide" },
    { id: "stacc", icon: Orbit, name: "STACC", title: "Simulate the motion", body: "Run each position in MuJoCo. Compare steady-state error, settling time and joint limits for two controllers on the same model.", href: "/#benchmark", label: "Inspect the benchmark" },
    { id: "nil", icon: Fingerprint, name: "NIL", title: "Evaluate the results", body: "Use one set of targets to choose a controller. Test that choice on a separate set and keep every miss in the report.", href: "/pilot/report.html", label: "View the sample report" },
    { id: "nelo-cli", icon: Terminal, name: "NELO CLI", title: "Command line", body: "A standalone command-line package is planned. For now, use NELO Studio to work with your robot model.", href: "/downloads?product=cli", label: "Check availability" },
];

export default function Products() {
    return <>
        <Nav />
        <main className="site">
            <div className="shell">
                <header className="intro split" id="nelo-studio">
                    <div>
                        <div className="eyebrow">NELO Studio</div>
                        <h1>From code<br/>to motion<span>.</span></h1>
                        <p>Describe a six-axis arm, run it in a physics simulator and see which controller holds its position. Studio brings all three steps into one workspace.</p>
                        <div className="actions">
                            <Link href="/downloads" className="pill">Download Studio <ArrowDownToLine /></Link>
                            <Link href="/products/rss" className="text-link">Explore RSS <ArrowRight /></Link>
                        </div>
                    </div>
                    <CodeWindow title="arm_6dof.rss" code={arm}/>
                </header>
                <section id="twin-engines" aria-label="Platform tools">
                    {products.map(({id, icon: Icon, name, title, body, href, label}) =>
                        <article className="product-line divided" key={id} id={id}>
                            <h2><Icon strokeWidth={1.5}/>{name}</h2>
                            <div><h3>{title}</h3><p>{body}</p></div>
                            {href.endsWith(".html") ? <a className="text-link" href={href}>{label}<ArrowUpRight/></a>
                                : <Link className="text-link" href={href}>{label}<ArrowRight/></Link>}
                        </article>)}
                </section>
            </div>
            <LeadForm />
        </main>
        <Footer />
    </>;
}
