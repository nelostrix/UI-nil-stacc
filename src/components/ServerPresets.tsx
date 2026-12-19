"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const servers = [
    ["Ollama", 11434], ["llama.cpp", 8080], ["LM Studio", 1234], ["vLLM", 8000],
    ["SGLang", 30000], ["LocalAI", 8080], ["Jan", 1337], ["MLX LM", 8080], ["Text Generation WebUI", 5000],
] as const;

export default function ServerPresets() {
    const [index, setIndex] = useState(0);
    const [note, setNote] = useState("");
    const url = `http://localhost:${servers[index][1]}/v1`;
    return <div className="presets">
        <label>Server preset
            <select value={index} onChange={e => {setIndex(+e.target.value); setNote("")}}>
                {servers.map(([name],i) => <option key={name} value={i}>{name}</option>)}
            </select>
        </label>
        <div className="command">
            <code>{url}</code>
            <button aria-label="Copy API base URL" type="button" onClick={async () => {
                try {await navigator.clipboard.writeText(url); setNote("Copied")}
                catch {setNote("Select the address above to copy it.")}
            }}>{note === "Copied" ? <Check size={17}/> : <Copy size={17}/>}</button>
        </div>
        <small role="status">{note || "Example address for a server on this computer"}</small>
    </div>;
}
