import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TolerancePlot from "@/components/TolerancePlot";
import ServerPresets from "@/components/ServerPresets";
import reference from "@/data/arm-reference.json";

export const metadata = {title:"Getting started",description:"Import a sample robot dataset, connect a local model and check a controller comparison in NELO Studio."};

export default function Guides() {
    return <><Nav/><main className="site shell guide">
        <header className="intro split"><div>
            <div className="eyebrow">Studio guides / First project</div>
            <h1>Compare two<br/>controllers<span>.</span></h1>
            <p>How often did each controller hold a simulated arm within 5 mm of its target? Adjust the tolerance to count trials by position error, then try the same comparison in Studio.</p>
            <div className="actions">
                <a download className="pill" href="/guides/arm-targets.csv">Download sample CSV <ArrowDownToLine/></a>
                <Link className="text-link" href="/downloads">Get Studio <ArrowRight/></Link>
            </div>
        </div><TolerancePlot/></header>
        <nav className="guide-index divided" aria-label="Guide sections">
            <a href="#files">01 / Import data</a><a href="#models">02 / Connect a model</a><a href="#check">03 / Verify results</a>
        </nav>
        <section id="files" className="section divided split">
            <div><div className="eyebrow">01 / Explorer</div><h2>Load the targets<span>.</span></h2>
                <p>Create a project folder in Studio. Use Import in Explorer to add the CSV. Each target has two rows, one for each controller.</p></div>
            <dl>
                <div><dt>target</dt><dd>Pair the two trials by this ID. There are {reference.points.length} test positions.</dd></div>
                <div><dt>x_mm, y_mm, z_mm</dt><dd>Requested tool position in millimetres.</dd></div>
                <div><dt>error_mm</dt><dd>Recorded distance from the target, rounded for display.</dd></div>
                <div><dt>settled_s</dt><dd>Time in seconds. A blank means no settling time was recorded.</dd></div>
                <div><dt>passed</dt><dd>Use this recorded result to count passes without introducing rounding errors.</dd></div>
            </dl>
        </section>
        <section id="models" className="section split divided">
            <div><div className="eyebrow">02 / Optional AI assistance</div><h2>Choose a model<span>.</span></h2>
                <p>Start your local model server. In Studio’s assistant settings, select the matching preset and check the API base URL against the server’s actual address.</p>
                <p>Choose <strong>Discover models</strong> or enter the model ID. Select <strong>Use in AI Assistance</strong>. If discovery fails, check the port, credentials and whether the server exposes <code>/v1/models</code>.</p>
            </div>
            <ServerPresets/>
        </section>
        <section id="check" className="section split divided">
            <div><div className="eyebrow">03 / Review</div><h2>Check the counts<span>.</span></h2>
                <p>Ask Studio to group the CSV by controller and count rows where <code>passed</code> is true. Compare the result with the recorded totals here. Inspect individual misses in the interactive benchmark.</p>
                <div className="actions"><Link className="text-link" href="/#benchmark">Explore targets <ArrowRight/></Link>
                <a className="text-link" href="/pilot/report.html">Read the method <ArrowUpRight/></a></div>
            </div>
            <div>{(["pd","bias"] as const).map(key => {
                const count = reference.points.filter(point => point[key].pass).length;
                return <div className="pass-meter" key={key}><div className="market-line">{key === "pd" ? "Standard PD" : "Bias-corrected"}<b>{count} / {reference.points.length}</b></div>
                    <div><div style={{width:count / reference.points.length * 100 + "%"}}/></div></div>;
            })}</div>
        </section>
    </main><Footer/></>;
}
