"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import Link from "next/link";

export default function ArmLab() {
    const [shoulder, setShoulder] = useState(64);
    const [elbow, setElbow] = useState(58);
    const a = shoulder * Math.PI / 180;
    const b = (shoulder - elbow) * Math.PI / 180;
    const x = 500 * Math.cos(a) + 400 * Math.cos(b);
    const y = 500 * Math.sin(a) + 400 * Math.sin(b);
    const tipX = 108 + x * .4;
    const tipY = 412 - y * .4;
    return <section className="shell section split divided" id="lab">
        <div>
            <div className="eyebrow">Interactive lab / 01</div>
            <h2>Where will the arm land<span>?</span></h2>
            <p>Move two joints and watch the tool position change. The shoulder rotates a 500 mm link. The elbow bends a second, 400 mm link relative to the first.</p>
            <div className="joint-controls">
                <label>Shoulder <output>{shoulder}°</output>
                    <input aria-label="Shoulder angle" type="range" min="30" max="90" value={shoulder} onChange={e => setShoulder(+e.target.value)}/>
                </label>
                <label>Elbow bend <output>{elbow}°</output>
                    <input aria-label="Elbow bend" type="range" min="0" max="65" value={elbow} onChange={e => setElbow(+e.target.value)}/>
                </label>
            </div>
            <div className="actions">
                <button className="text-link" onClick={() => {setShoulder(64); setElbow(58)}}><RotateCcw/> Reset pose</button>
                <Link className="text-link" href="#benchmark">Compare controllers ↓</Link>
            </div>
        </div>
        <figure className="arm-lab">
            <figcaption>Planar kinematics <span>XY / mm</span></figcaption>
            <svg viewBox="0 0 520 458" role="img" aria-label={`Tool at X ${x.toFixed(1)}, Y ${y.toFixed(1)} millimetres`}>
                <defs>
                    <pattern id="dots" patternUnits="userSpaceOnUse" width="20" height="20" x="8" y="12"><circle r="1.35" cx="1.35" cy="1.35" fill="#444"/></pattern>
                    <linearGradient id="metal" x2="0" y2="1"><stop stopColor="#fff"/><stop offset=".55" stopColor="#cacaca"/><stop offset="1" stopColor="#838383"/></linearGradient>
                </defs>
                <rect width="520" height="458" fill="url(#dots)"/>
                <path d="M108 26V412H490 M108 52A360 360 0 0 1 468 412" fill="none" stroke="#555"/>
                <path d={`M108 ${tipY}H${tipX}V412`} stroke="var(--accent)" strokeDasharray="4 5" fill="none"/>
                <path d="M61 430H155L148 415H68Z" fill="#777"/>
                <g transform={`translate(108 412) rotate(${-shoulder})`}>
                    <rect y="-18" width="200" height="36" rx="14" fill="url(#metal)"/>
                    <rect x="36" y="-7" width="128" height="14" rx="7" fill="#202020"/>
                    <circle r="26" fill="#141414" stroke="#bbb" strokeWidth="5"/><circle r="10" fill="var(--accent)"/>
                    <g transform={`translate(200 0) rotate(${elbow})`}>
                        <path d="M0 -16 L142 -11 V11 L0 16Z" fill="url(#metal)"/>
                        <path d="M105 -12V12M112 -12V12M119 -12V12" stroke="#333" strokeWidth="3"/>
                        <circle r="22" fill="#141414" stroke="#eee" strokeWidth="5"/><circle r="9" fill="#777"/>
                        <path d="M138 -14H147V14H138Z" fill="var(--accent)"/>
                    </g>
                </g>
                <circle cx={tipX} cy={tipY} r="13" stroke="var(--accent)" fill="#ff692f22"/>
                <circle cx={tipX} cy={tipY} r="4" fill="var(--accent)"/>
            </svg>
            <div><span>X <b>{x.toFixed(1)}</b></span><span>Y <b>{y.toFixed(1)}</b></span><span>Reach <b>{Math.hypot(x,y).toFixed(1)}</b></span></div>
        </figure>
    </section>;
}
