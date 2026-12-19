import Link from "next/link";
import { ArrowRight, ArrowUpRight, CodeXml, Cpu, Globe, PanelsTopLeft, Plus, Shapes, FileText } from "lucide-react";

const tools = [
    [CodeXml, "Editor", "Open a folder, choose a Python environment and run a file in the integrated terminal. Keep diagnostics near the line you’re editing."],
    [Globe, "Project browser", "Read documentation beside your code. Search a page, inspect it with developer tools or check the layout at phone and tablet widths."],
    [Cpu, "Model connections", "Connect Ollama or llama.cpp on your machine, point Studio at a compatible server, or configure a hosted API."],
    [Shapes, "Artifacts", "Revisit generated diagrams, images and documents from the sidebar. Open a result for a closer look or reference it in another question."],
    [FileText, "Research files", "Import PDFs and datasets from your computer. Review a paper alongside its source data and check extracted LaTeX against the original."],
    [PanelsTopLeft, "Workspace layout", "Keep separate histories for each project. Pin a conversation, collapse the rest and bring up a terminal when you need it."],
] as const;

export function StudioGuide() {
    return <section className="shell section" id="studio">
        <div className="eyebrow">Inside NELO Studio</div>
        <div className="guide-head"><h2>Your project,<br/>from paper to code<span>.</span></h2>
            <div><p>Start with a research paper. Open the dataset, write a controller and ask a model to explain the results without losing your place.</p>
            <Link href="/updates" className="text-link">What’s new in Studio <ArrowRight/></Link></div>
        </div>
        <div className="guide-tools">{tools.map(([Icon, title, text]) =>
            <article key={title}><Icon size={23} strokeWidth={1.5}/><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>;
}

const questions = [
    ["Do I need a physical robot?", "You can explore the arm above and compare simulation results with just a browser. Hardware testing comes later, when you need to validate the controller on a real machine."],
    ["How does the arm demo differ from the benchmark?", "The two-link demo calculates position from joint angles. The benchmark uses a simulated six-axis arm and records error and settling time after a controller moves it to a target."],
    ["Can I use a local model?", "Yes. Start a supported runtime such as Ollama, download a model that fits your machine and select it in Studio. Hosted providers need a connection and may charge separately. Available tools vary by model."],
    ["How can I keep memory use down?", "Start with the editor and one project. Close unused browser tabs and stop any local model you no longer need. If your machine has limited memory, choose a smaller model or a hosted provider."],
    ["Which parts are free?", "The editor, robot description language and simulation are free to use. See Pricing for export features and the separate engineering pilot."],
] as const;

export function FieldGuide() {
    return <>
        <section className="shell section divided split resources" id="resources">
            <div><div className="eyebrow">Field notes</div><h2>Run your first experiment<span>.</span></h2>
                <p>Follow a six-axis arm from its model description to measured results. Use the report as a template for your own comparison.</p></div>
            <div className="resource-links">
                <Link href="/products/rss"><small>01</small>Read the RSS guide<ArrowRight/></Link>
                <Link href="/guides"><small>02</small>Try the sample dataset<ArrowRight/></Link>
                <a href="/pilot/report.html"><small>03</small>Inspect the simulation report<ArrowUpRight/></a>
                <Link href="/downloads"><small>04</small>Install the desktop tools<ArrowRight/></Link>
            </div>
        </section>
        <section className="shell section divided split questions" id="faq">
            <div><div className="eyebrow">FAQ</div><h2>Before you start<span>.</span></h2></div>
            <div>{questions.map(([title, text]) => <details key={title}><summary>{title}<Plus size={19}/></summary><p>{text}</p></details>)}</div>
        </section>
    </>;
}
