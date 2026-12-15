"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import reference from "@/data/arm-reference.json";

const heights = Array.from(new Set(reference.points.map(p => p.z)));
const controllers = { pd: "Standard PD", bias: "Bias-corrected" };

export default function Benchmark() {
    const [mode, setMode] = useState<keyof typeof controllers>("bias");
    const [height, setHeight] = useState(heights[0]);
    const [index, setIndex] = useState(0);
    const layer = reference.points.filter(p => p.z === height);
    const point = layer[index];
    const trial = point[mode];
    const passed = reference.points.filter(p => p[mode].pass).length;

    return <div className="instrument" aria-label="Recorded simulation results" role="group">
        <div className="instrument-head">
            <div><small>Targets passed · all heights</small>
                <strong>{passed}<span> / {reference.points.length}</span></strong></div>
            <div className="switch" aria-label="Controller" role="group">
                {(Object.keys(controllers) as Array<keyof typeof controllers>).map(key =>
                    <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}>{controllers[key]}</button>)}
            </div>
        </div>
        <div className="plot">
            <div className="plot-inner">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                    <g fill="none" stroke="#393939" strokeWidth=".24">
                        <circle cx="50" cy="50" r="41" />
                        <circle cx="50" cy="50" r="25.625" />
                        <circle cx="50" cy="50" r="46" strokeDasharray=".4 1.6"/>
                        {Array.from({length:5}, (_, i) => <path key={i} d="M4 50h92" transform={`rotate(${i*36} 50 50)`}/>)}
                        <path d="M50 4v92" strokeDasharray="1 1"/>
                        <path stroke="#eee" strokeWidth=".45" d="M48 50h4M50 48v4"/>
                    </g>
                </svg>
                {layer.map((p, i) => <button type="button" key={i} aria-pressed={i === index}
                    aria-label={`Target ${i + 1}, ${p.x}, ${p.y}, ${height} millimetres`} onClick={() => setIndex(i)}
                    style={{left: `${50 + p.x * .1025}%`, top: `${50 - p.y * .1025}%`}} data-pass={p[mode].pass}/>)}
            </div>
            <small>XY / mm</small>
            <small>MuJoCo {reference.version}</small>
        </div>
        <div className="height-chooser"><small>Height (mm)</small>
            <div className="switch">{heights.map(z => <button type="button" aria-pressed={height === z}
                key={z} onClick={() => setHeight(z)}>{z}</button>)}</div>
        </div>
        <div className="readout">
            <button type="button" aria-label="Previous target" onClick={() => setIndex((index + layer.length - 1) % layer.length)}><ChevronLeft size={18}/></button>
            <div aria-live="polite">
                <div><small>XYZ (mm)</small>{point.x}, {point.y}, {height}</div>
                <div><small>Error</small>{trial.error.toFixed(2)} mm</div>
                <div><small>Settled</small>{trial.settled === null ? "Missed" : `${trial.settled.toFixed(2)} s`}</div>
            </div>
            <button type="button" aria-label="Next target" onClick={() => setIndex((index + 1) % layer.length)}><ChevronRight size={18}/></button>
        </div>
    </div>;
}
