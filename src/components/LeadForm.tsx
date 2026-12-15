import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function LeadForm() {
    return <section id="contact" className="shell section endnote">
        <div><div className="eyebrow">Engineering pilot</div>
            <h2>Bring your own targets.</h2>
            <p>Have a fixed arm in mind? Compare two controllers on your own set of positions in a four-week simulation pilot.</p>
        </div>
        <Link href="/pricing#pilot" className="pill">See scope and pricing <ArrowUpRight /></Link>
    </section>;
}
