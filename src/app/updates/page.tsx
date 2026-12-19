import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import preview from "@/data/preview.json";
import release from "@/data/releases.json";

export const metadata = { title: "Studio release notes", description: "Explore desktop preview features, platform support and installation notes for NELO Studio." };

const changes = [
    ["01", "A browser beside your work", "Open the project browser and use the menu to pick Dark, Light or Follow system. Move the pointer to the top to reveal the project header. The Downloads panel tracks files saved during your session."],
    ["02", "Models and conversations", "Choose a local runtime or an API provider in the assistant settings. Expand a project to see its five most recent conversations, load older chats on demand or pin a thread to return to it."],
    ["03", "Files and visual answers", "Open a PDF in the editor or import a dataset through Explorer. Use Artifacts to revisit a diagram or an image that a model returned. Image generation depends on the selected model and provider."],
    ["04", "Editor and diagnostics", "Choose a color theme in Appearance. Check language hints near the cursor and see Vim mode in the bottom status bar. Use the terminal to run a script in its project environment."],
];

export default function Updates() {
    return <><Nav/><main className="site shell">
        <header className="intro">
            <div className="eyebrow">Release notes / {preview.version}</div>
            <h1>What’s new in Studio<span>.</span></h1>
            <p>Read a paper, test a model and inspect its output in the same project. This desktop preview brings the browser, editor and assistant closer together.</p>
            <div className="actions">
                <Link className="pill" href="/downloads">Choose a build <ArrowDownToLine/></Link>
                <a className="text-link" href="#compatibility">Check compatibility <ArrowRight/></a>
            </div>
        </header>
        {changes.map(([num, title, text]) => <section key={num} className="change-row divided"><small>{num}</small><h3>{title}</h3><p>{text}</p></section>)}
        <section id="compatibility" className="section split divided questions">
            <div><div className="eyebrow">Before updating</div><h2>Compatibility<span>.</span></h2></div>
            <div className="compatibility">
                <h3>Desktop platforms</h3>
                <p>Check Downloads for the published x64 builds. The embedded browser uses Edge WebView2 on Windows and WebKitGTK on Linux. Some sites may require a separate supported browser for sign-in or chat.</p>
                <h3>Working with files</h3>
                <p>Back up your projects before installing a preview. Treat PDF-to-LaTeX output as a draft. Check equations, columns and figures against the original document.</p>
                <h3>Stable Linux release</h3>
                <p>Prefer the previous version? The stable channel keeps the existing Linux packages and installation script.</p>
                <Link className="text-link" href="/downloads?os=Linux&channel=stable">Get {release.version} for Linux <ArrowUpRight/></Link>
            </div>
        </section>
    </main><Footer/></>;
}
