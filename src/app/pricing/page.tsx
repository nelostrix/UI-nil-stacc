import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PilotOffer from "./PilotOffer";

export const metadata = {
    title: "Pricing and simulation pilots",
    description: "Download the free NELO Studio core or request a four-week arm simulation pilot with your own targets.",
};

export default function Pricing() {
    return <>
        <Nav />
        <main className="site shell">
            <header className="intro price-intro">
                <div className="eyebrow">Pricing</div>
                <h1>Start with Studio<span>.</span></h1>
                <p>Explore the tools on your own or work with our engineers to test one robot arm against your targets.</p>
            </header>
            <PilotOffer />
        </main>
        <Footer />
    </>;
}
