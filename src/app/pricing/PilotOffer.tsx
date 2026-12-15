"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowDown, Check, Download, Copy } from "lucide-react";
import { useState } from "react";
import { pilotInbox as email } from "@/data/contact";
import releases from "@/data/releases.json";

const studio = releases.pricing.studio;
const markets = {
    international: { name: "International", fee: 2500, display: "$2,500", currency: "USD", example: 100 },
    india: { name: "India", fee: 100000, display: "₹1,00,000", currency: "INR", example: 2000 },
};
const stages = [
    ["Define the test", "Agree on one fixed arm model, up to 250 target positions and the pass criteria. Time the same task in your current tools."],
    ["Compare controllers", "Run standard and bias-corrected PD in MuJoCo. Choose one controller using only the selection targets."],
    ["Test unseen positions", "Measure the chosen controller on the remaining targets. Inspect misses, unsolved positions and limit violations."],
    ["Replay together", "Receive the RSS model, target plan, results and printable report. Repeat the evaluation and compare the time spent at equal quality."],
];

export default function PilotOffer() {
    const [region, setRegion] = useState<keyof typeof markets>("international");
    const [rate, setRate] = useState("");
    const [arm, setArm] = useState("");
    const [goal, setGoal] = useState("");
    const [notice, setNotice] = useState("");
    const [fallback, setFallback] = useState(false);
    const market = markets[region];
    const cost = Number(rate || market.example);
    const hours = cost > 0 ? Math.ceil(market.fee * 10 / cost) / 10 : null;
    const body = `Hello NELO,\n\nI would like to discuss a four-week arm simulation pilot at the proposed fee of ${market.display} (${market.currency}).\n\nRobot arm / model\n${arm.trim()}\n\nWhat we want to measure\n${goal.trim()}\n\nCould we schedule a fit review?`;
    const draft = `mailto:${email}?subject=${encodeURIComponent("NELO | Arm simulation pilot · " + market.name)}&body=${encodeURIComponent(body)}`;
    const valid = !!arm.trim() && !!goal.trim();
    function resetNotice() { setNotice(""); setFallback(false); }
    function changeRegion(key: keyof typeof markets) {
        if (key === region) return;
        setRegion(key);
        setRate("");
        resetNotice();
    }
    const regionSelect = <select value={region} onChange={e => changeRegion(e.target.value as keyof typeof markets)}>
        <option value="international">International</option>
        <option value="india">India</option>
    </select>;

    return <>
        <div className="market-line">
            <span>Engineering pilot region</span>
            <div className="switch" role="group" aria-label="Pilot region">
                {(Object.keys(markets) as Array<keyof typeof markets>).map(key =>
                    <button key={key} onClick={() => changeRegion(key)} aria-pressed={key === region}>{markets[key].name}</button>)}
            </div>
        </div>
        <section className="plans" aria-label="Options">
            <div>
                <h3>Studio Core</h3>
                <div className="price">Free</div>
                <p>For individual exploration.</p>
                <ul>{["Editor and RSS robot design", "Live MuJoCo simulation", "AI coding agent integrations", `${studio.trialDays} days of ROS 2 and BOM exports`].map(x => <li key={x}><Check />{x}</li>)}</ul>
                <Link href="/downloads" className="pill secondary">Download Studio <Download /></Link>
            </div>
            <div>
                <h3>Early access</h3>
                <div className="price">{studio.price} <small>USD · {studio.period}</small></div>
                <p>{studio.buyUrl ? studio.label : "Planned price. Checkout is closed."}</p>
                <ul>{["Perpetual Studio license", "ROS 2 packages and launch files", "Bill of materials in CSV and Markdown", "All updates during early access"].map(x => <li key={x}><Check />{x}</li>)}</ul>
                {studio.buyUrl ? <a href={studio.buyUrl} className="pill secondary">Get a license <ArrowUpRight /></a>
                    : <Link href="/downloads" className="pill secondary">Try exports for {studio.trialDays} days <ArrowUpRight /></Link>}
            </div>
            <div className="featured">
                <h3>Engineering pilot</h3>
                <div className="price" aria-live="polite">{market.display} <small>{market.currency} · proposed fee</small></div>
                <p>Four weeks with our engineers.</p>
                <ul>{["One arm and up to 250 positions", "Two controllers tested in simulation", "Replay data and a printable report", "A working session with your team"].map(x => <li key={x}><Check />{x}</li>)}</ul>
                <a href="#pilot" className="pill">Explore the pilot <ArrowDown /></a>
            </div>
        </section>

        <section id="pilot" className="section split divided">
            <div>
                <div className="eyebrow">Four-week pilot</div>
                <h2>What will your arm reach?</h2>
                <p>Find out which positions meet a 5 mm tolerance in simulation before you spend lab time on them. The pilot covers position only. Hardware, grasping and deployment are outside scope.</p>
                <div className="pilot-quote">
                    <label><span className="sr-only">Proposal region</span>{regionSelect}</label>
                    <span aria-live="polite">{market.display} {market.currency} · proposed</span>
                </div>
                <div className="actions">
                    <a href="#request" className="pill">Request a pilot <ArrowDown /></a>
                    <a className="text-link" href={`/pilot/${region}.pdf`} download>Brief · PDF <Download /></a>
                </div>
                <Link className="text-link more" href="/#benchmark">Inspect the reference experiment <ArrowUpRight /></Link>
            </div>
            <ol className="steps">{stages.map(([title, description], index) =>
                <li key={title}><small>0{index + 1}</small><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
        </section>

        <section className="economics divided">
            <div><h3>What would cover the fee?</h3><p>Enter your engineering cost per hour. This estimates the time you would need to save, with the same quality of work.</p></div>
            <label>Hourly cost ({market.currency})
                <input type="number" min="1" step="any" value={rate} placeholder={String(market.example)} onChange={e => setRate(e.target.value)} />
            </label>
            <div aria-live="polite"><strong>{hours !== null && Number.isFinite(hours) ? `${hours.toLocaleString("en-US")} h` : "—"}</strong><p>{rate ? "Break-even time" : `Example at ${market.currency} ${market.example}/h`}</p></div>
        </section>

        <section id="request" className="section split divided">
            <div>
                <div className="eyebrow">Request a pilot</div>
                <h2>Tell us about your arm<span>.</span></h2>
                <p>We’ll check your model and agree on scope and price before work starts.</p>
                <p><a className="text-link" href={`mailto:${email}`}>{email} <ArrowUpRight /></a></p>
            </div>
            <form className="inquiry" onSubmit={e => {
                e.preventDefault();
                if (!valid) { setNotice("Add an arm and a task first."); return; }
                window.location.href = draft;
                setNotice("Review and send the draft in your email app. You can also save a copy below.");
            }}>
                <div className="market-line">
                    <label>Pilot region{regionSelect}</label>
                    <span>{market.display} {market.currency} · proposed</span>
                </div>
                <label>Robot arm or model<input required maxLength={90} value={arm} placeholder="e.g. Six-axis bench arm" onChange={e => { setArm(e.target.value); resetNotice(); }}/></label>
                <label>What do you want to measure?<textarea required maxLength={360} rows={2} value={goal} placeholder="e.g. Hold each target within 5 mm" onChange={e => { setGoal(e.target.value); resetNotice(); }}/></label>
                <p>Use non-sensitive details. You send the draft from your email app.</p>
                <div className="actions">
                    <button className="pill" type="submit">Open email draft <ArrowUpRight /></button>
                    <button className="text-link" type="button" onClick={async () => {
                        if (!valid) { setNotice("Add an arm and a task first."); return; }
                        try {
                            await navigator.clipboard.writeText(body);
                            setNotice(`Request copied. Send it to ${email}.`);
                        } catch { setFallback(true); setNotice("Select and copy your request below."); }
                    }}><Copy /> Copy request</button>
                    <button className="text-link" type="button" onClick={() => {
                        if (!valid) { setNotice("Add an arm and a task first."); return; }
                        const file = new Blob([`To: ${email}\n\n${body}\n`], { type: "text/plain;charset=utf-8" });
                        const link = document.createElement("a");
                        link.href = URL.createObjectURL(file);
                        link.download = "NELO-pilot-request.txt";
                        link.click();
                        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
                        setNotice("Draft saved locally. Nothing was sent.");
                    }}><Download /> Save draft</button>
                </div>
                <p role="status">{notice}</p>
                {fallback && <textarea aria-label="Email draft" rows={6} readOnly onFocus={e => e.target.select()} value={body}/>}
            </form>
        </section>
    </>;
}
