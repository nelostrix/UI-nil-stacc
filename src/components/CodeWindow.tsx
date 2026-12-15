import { FileCode2 } from "lucide-react";

function highlightRss(source: string) {
    const token = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(--[A-Za-z0-9_-]+)|(\b\d+(?:\.\d+)?(?:mm|cm|m\/s|m|kg|g|deg\/s|deg|rad\/s|rad|rpm|Nm|N|hz|khz)?\b)|(\b(?:robot|component|use|var)\b)|([A-Za-z_][\w-]*)(?=\s*:)|([#.][A-Za-z_][\w-]*)/g;
    const out: React.ReactNode[] = [];
    let last = 0;
    let m: RegExpExecArray | null;
    let key = 0;
    while ((m = token.exec(source))) {
        if (m.index > last) out.push(source.slice(last, m.index));
        const [text, comment, , , , keyword, prop] = m;
        const color = comment ? "text-[var(--color-smoke)] italic"
            : keyword ? "text-[var(--color-ember)] font-semibold"
            : prop ? "text-[var(--color-pearl)]"
            : "text-[#ffb590]";
        out.push(<span key={key++} className={color}>{text}</span>);
        last = m.index + text.length;
    }
    if (last < source.length) out.push(source.slice(last));
    return out;
}


export default function CodeWindow({ title, code }: { title: string; code: string }) {
    return <figure className="code-view">
        <figcaption><FileCode2 size={16}/>{title}</figcaption>
        <pre tabIndex={0}><code>{highlightRss(code)}</code></pre>
    </figure>;
}
