"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Brand from "./Brand";

const pages = [
    ["/products", "Products"], ["/usecases", "Use cases"], ["/guides", "Guides"], ["/pricing", "Pricing"], ["/updates", "Updates"], ["/downloads", "Downloads"],
];

export default function Nav() {
    const [open, setOpen] = useState(false);
    const menu = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        if (!open) return;
        function close(e: KeyboardEvent) {
            if (e.key === "Escape") { setOpen(false); menu.current?.focus(); }
        }
        window.addEventListener("keydown", close);
        return () => window.removeEventListener("keydown", close);
    }, [open]);

    return <nav className="site-nav" aria-label="Main" onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
    }}>
        <div className="shell">
            <Brand />
            <button type="button" ref={menu} aria-controls="site-links" aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"} className="mobile-nav" onClick={() => setOpen(!open)}>
                {open ? <X /> : <Menu />}
            </button>
            <div id="site-links" data-open={open}>
                {pages.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}
                    aria-current={pathname.startsWith(href) ? "page" : undefined}>{label}</Link>)}
            </div>
            <Link className="nav-pilot" href="/pricing#request" onClick={() => setOpen(false)}>
                Request a pilot <ArrowUpRight size={16} />
            </Link>
        </div>
    </nav>;
}
