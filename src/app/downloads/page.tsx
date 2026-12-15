"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDownToLine, Check, ChevronDown, Copy, Terminal } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import release from "@/data/releases.json";

const { linux, macos, windows } = release.studio;
const platforms = ["Linux", "macOS", "Windows", "NELO CLI"] as const;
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
    return <div className="installer divided">
        <div className="market-line">
            <div><h3>{item.title}</h3><small>{item.arch} · {item.size}</small></div>
            <a className="pill secondary" href={item.downloadUrl} aria-label={`Download ${item.fileName}`}>Download <ArrowDownToLine /></a>
        </div>
        <details>
            <summary>Install and verify <ChevronDown size={15}/></summary>
            <p className="compact">Run in your download folder and compare the SHA-256 hash before installing.</p>
            <Command text={`sha256sum ${item.fileName}`}/>
            <code>{item.sha256}</code>
            {item.installCmd && <Command text={item.installCmd}/>}
        </details>
    </div>;
}

export default function Downloads() {
    const [platform, setPlatform] = useState<Platform>("Linux");
    useEffect(() => {
        const ua = navigator.userAgent;
        const cli = new URLSearchParams(window.location.search).get("product") === "cli";
        setPlatform(cli ? "NELO CLI" : /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "macOS" : "Linux");
    }, []);
    const available = packages[platform].filter(p => p.available !== false && p.downloadUrl && p.sha256);
    return <>
        <Nav />
        <main className="site shell downloads">
            <header className="intro">
                <div className="eyebrow">Downloads · {release.version} · {release.releaseDate}</div>
                <h1>Get NELO Studio<span>.</span></h1>
                <p>The editor, RSS and simulation are free. Try ROS 2 and bill of materials exports for {release.pricing.studio.trialDays} days. <Link href="/pricing" className="text-link">Compare plans <ArrowUpRight /></Link></p>
            </header>
            <div className="switch" role="group" aria-label="Platform">
                {platforms.map(p => <button key={p} aria-pressed={p === platform} onClick={() => setPlatform(p)}>{p}</button>)}
            </div>
            <section key={platform} className="delivery divided" aria-label={platform}>
                {available.length ? <>
                    <div>
                        <h2>{platform}</h2>
                        {platform === "Linux" && <>
                            <p className="compact">Use the installer to detect your distribution, or choose a package.</p>
                            <Command text="curl -fsSL https://nelorobotics.tech/install.sh | bash"/>
                            <a className="text-link" href="/install.sh">Review install.sh <ArrowUpRight/></a>
                        </>}
                    </div>
                    <div>{available.map(item => <InstallerRow key={item.fileName} item={item}/>)}</div>
                </> : <>
                    <h2>{platform}</h2>
                    <div>
                        <h3>Awaiting release</h3>
                        <p>{platform === "NELO CLI" ? "The standalone command-line package hasn’t been published yet." :
                            `There’s no published ${platform} installer for this release yet.`} You can still explore the simulation results in your browser.</p>
                        <div className="actions">
                            <button className="pill" onClick={() => setPlatform("Linux")}>Linux packages <ArrowDownToLine/></button>
                            <Link href="/#benchmark" className="text-link">View benchmark <ArrowUpRight/></Link>
                        </div>
                    </div>
                </>}
            </section>
        </main>
        <Footer />
    </>;
}
