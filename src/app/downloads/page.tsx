"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDownToLine, Check, ChevronDown, Copy, Terminal } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import preview from "@/data/preview.json";
import release from "@/data/releases.json";

const { linux, macos, windows } = release.studio;
const platforms = ["Windows", "Linux", "macOS", "NELO CLI"] as const;
type Platform = typeof platforms[number];
type Installer = {
    title: string;
    arch: string;
    size: string;
    fileName: string;
    installCmd: string | null;
    downloadUrl: string;
    sha256: string;
    available?: boolean;
};
const packages: Record<Platform, Installer[]> = {
    Linux: [linux.appimage, linux.deb, linux.rpm, linux.pacman],
    macOS: [macos.dmg, macos.x64Dmg],
    Windows: [windows.exe],
    "NELO CLI": [],
};

const previewPackages = (preview.assets as Pick<Installer, "fileName" | "size" | "sha256" | "downloadUrl">[]).map(asset => {
    const file = asset.fileName;
    const base = file.endsWith(".exe") ? windows.exe : file.endsWith(".deb") ? linux.deb :
        file.endsWith(".rpm") ? linux.rpm : linux.appimage;
    return { ...base, ...asset, available: true, installCmd: base.installCmd?.replaceAll(base.fileName, file) ?? null };
});

function Command({ text }: { text: string }) {
    const [message, setMessage] = useState("");
    useEffect(() => {
        if (!message) return;
        const id = setTimeout(() => setMessage(""), 3000);
        return () => clearTimeout(id);
    }, [message]);
    return <>
        <div className="command">
            <Terminal size={17} />
            <code>{text}</code>
            <button type="button" aria-label="Copy command" title="Copy command" onClick={async () => {
                try { await navigator.clipboard.writeText(text); setMessage("Copied"); }
                catch { setMessage("Select the command to copy it manually."); }
            }}>{message === "Copied" ? <Check size={17}/> : <Copy size={17}/>}</button>
        </div>
        <span className={message === "Copied" ? "sr-only" : "copy-note"} role="status">{message}</span>
    </>;
}

function InstallerRow({ item }: { item: Installer }) {
    const hash = item.fileName.endsWith(".exe") ? "Get-FileHash -Algorithm SHA256" :
        item.fileName.endsWith(".dmg") ? "shasum -a 256" : "sha256sum";
    return <div className="installer divided">
        <div className="market-line">
            <div><h3>{item.title}</h3><small>{item.arch} · {item.size}</small></div>
            <a className="pill secondary" href={item.downloadUrl} aria-label={`Download ${item.fileName}`}>Download <ArrowDownToLine /></a>
        </div>
        <details>
            <summary>Install and verify <ChevronDown size={15}/></summary>
            <p className="compact">Open {item.fileName.endsWith(".exe") ? "PowerShell" : "a terminal"} in your download folder. Compare the SHA-256 result with the value below before installing.</p>
            <Command text={`${hash} ${item.fileName}`}/>
            <code>{item.sha256}</code>
            {item.installCmd && <Command text={item.installCmd}/>}
        </details>
    </div>;
}

export default function Downloads() {
    const [platform, setPlatform] = useState<Platform>("Linux");
    const [stable, setStable] = useState(false);
    useEffect(() => {
        const ua = navigator.userAgent;
        const params = new URLSearchParams(window.location.search);
        setStable(params.get("channel") === "stable");
        const os = params.get("os");
        const preferred = /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "macOS" : "Linux";
        setPlatform(os === "Windows" || os === "Linux" ? os : params.get("product") === "cli" ? "NELO CLI" : preferred);
    }, []);
    const builds = previewPackages.filter(p => p.fileName.endsWith(".exe") ? platform === "Windows" : platform === "Linux");
    const isPreview = builds.length > 0 && (platform === "Windows" || !stable);
    const available = isPreview ? builds : packages[platform].filter(p => p.available !== false && p.downloadUrl && p.sha256);
    return <>
        <Nav />
        <main className="site shell downloads">
            <header className="intro">
                <div className="eyebrow">Desktop downloads</div>
                <h1>Get NELO Studio<span>.</span></h1>
                <p>The editor, RSS and simulation are free. Try ROS 2 and bill of materials exports for {release.pricing.studio.trialDays} days. <Link href="/pricing" className="text-link">Compare plans <ArrowUpRight /></Link></p>
            </header>
            <div className="switch" role="group" aria-label="Platform">
                {platforms.map(p => <button key={p} aria-pressed={p === platform} onClick={() => { setPlatform(p); setStable(false); }}>{p}</button>)}
            </div>
            <section key={platform} className="delivery divided" aria-label={platform}>
                {available.length ? <>
                    <div>
                        <h2>{platform}</h2>
                        <div className="eyebrow">{isPreview ? preview.version : release.version + " · Stable"}</div>
                        {builds.length > 0 && platform === "Linux" && <div className="switch channel-choice" role="group" aria-label="Release channel">
                            <button aria-pressed={!stable} onClick={() => setStable(false)}>Preview</button>
                            <button aria-pressed={stable} onClick={() => setStable(true)}>Stable</button>
                        </div>}
                        {isPreview && <>
                            <p>Preview build for x86-64. Back up your projects before trying it. {platform === "Windows" ? "Verify the checksum, then open the .exe installer. This preview is unsigned." : "Choose one package. Use the AppImage for a portable copy, DEB for Ubuntu or Debian, or RPM for Fedora."}</p>
                            <Link href="/updates" className="text-link">Read release notes <ArrowUpRight/></Link>
                        </>}
                        {platform === "Linux" && !isPreview && <>
                            <p className="compact">Use the stable installer to detect your distribution, or choose a package.</p>
                            <Command text="curl -fsSL https://nelorobotics.tech/install.sh | bash"/>
                            <a className="text-link" href="/install.sh">Review install.sh <ArrowUpRight/></a>
                        </>}
                    </div>
                    <div>{available.map(item => <InstallerRow key={item.fileName} item={item}/>)}</div>
                </> : <>
                    <h2>{platform}</h2>
                    <div>
                        <h3>{platform} isn’t available yet</h3>
                        <p>{platform === "NELO CLI" ? "The standalone command-line package hasn’t been published yet." :
                            `There’s no published ${platform} installer for this release yet.`} You can still explore the simulation results in your browser.</p>
                        <div className="actions">
                            {previewPackages.some(item => item.fileName.endsWith(".exe")) && <button className="pill" onClick={() => setPlatform("Windows")}>Windows installer <ArrowDownToLine/></button>}
                            <button className="pill secondary" onClick={() => {setPlatform("Linux"); setStable(false)}}>Linux packages <ArrowDownToLine/></button>
                            <Link href="/#benchmark" className="text-link">View benchmark <ArrowUpRight/></Link>
                        </div>
                    </div>
                </>}
            </section>
            <section className="divided section">
                <div className="eyebrow">Quick start</div>
                <h2>After installation<span>.</span></h2>
                <div className="guide-tools">
                    <article><small>01</small><h3>Open a project</h3><p>Use the folder picker to open a working directory. Import a sample CSV to try the editor with recorded simulation data.</p><Link href="/guides" className="text-link">Get the sample project data <ArrowUpRight/></Link></article>
                    <article><small>02</small><h3>Set up your tools</h3><p>Pick the environment for your code in Editor settings. For local AI, start your model server and select an installed model in Studio.</p></article>
                    <article><small>03</small><h3>Try a simulation</h3><p>Follow the RSS guide to describe an arm and inspect its joints. Install optional simulation tools if prompted.</p><Link className="text-link" href="/products/rss">Read the guide <ArrowUpRight/></Link></article>
                </div>
            </section>
        </main>
        <Footer />
    </>;
}
