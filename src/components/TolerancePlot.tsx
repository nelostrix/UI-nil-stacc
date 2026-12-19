"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import reference from "@/data/arm-reference.json";

export default function TolerancePlot() {
    const { points } = reference;
    const [limit, setLimit] = useState(5);
    const y = (error: number) => 206 - error * 1.15;
    const count = (key: "pd" | "bias") => points.filter(p => p[key].error <= limit).length;
    return <figure className="tolerance">
        <figcaption>Position error <span>mm / {points.length} targets</span></figcaption>
        <svg viewBox="0 0 454 235" role="img" aria-label={`Targets within ${limit} mm. Standard PD ${count("pd")}, bias-corrected ${count("bias")}`}>
            {[0,40,80,120,160].map(tick => <g key={tick}>
                <text x="1" y={y(tick)+4}>{tick}</text>
                <path d={`M36 ${y(tick)}H446`} stroke="#333"/>
            </g>)}
            <rect x="36" y={y(limit)} width="410" height={206-y(limit)} fill="#ff692f16"/>
            {points.map(({pd,bias},i) => <g key={i} transform={`translate(${39 + i*403/(points.length-1)},0)`}>
                <title>{`Target ${i+1} · PD ${pd.error} mm · Corrected ${bias.error} mm`}</title>
                <circle cy={y(pd.error)} r="2.25" fill="#ddd"/>
                <circle cy={y(bias.error)} r="2.25" fill="#ff692f"/>
            </g>)}
            <path d={`M36 ${y(limit)}H446`} stroke="#ff692f" strokeDasharray="5 3"/>
            <text x="36" y="229">01</text><text x="220" y="229">Target</text><text x="430" y="229">80</text>
        </svg>
        <div className="trial-counts" aria-live="polite">
            <span>Standard PD <b>{count("pd")} / {points.length}</b></span>
            <span>Bias-corrected <b>{count("bias")} / {points.length}</b></span>
        </div>
        <div className="tolerance-input">Within {limit} mm
            <input type="range" min="1" max="160" value={limit} aria-label="Allowed position error in millimetres" onChange={e=>setLimit(+e.target.value)}/>
            <button type="button" aria-label="Reset tolerance to 5 mm" onClick={()=>setLimit(5)}><RotateCcw size={16}/></button>
        </div>
    </figure>;
}
