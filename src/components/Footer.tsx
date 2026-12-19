import Link from "next/link";
import { pilotInbox } from "@/data/contact";
import Brand from "./Brand";

export default function Footer() {
    return <footer className="site-footer">
        <div className="shell">
            <Brand />
            <div>
                <Link href="/products">Products</Link>
                <Link href="/products/rss">RSS</Link>
                <Link href="/usecases">Use cases</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/downloads">Downloads</Link>
                <a href={`mailto:${pilotInbox}`}>Contact</a>
                <Link href="/updates">Release notes</Link>
                <Link href="/#faq">FAQ</Link>
            </div>
            <small>© {new Date().getFullYear()} NELO Robotics Pvt Ltd · Lucknow, India</small>
        </div>
    </footer>;
}
