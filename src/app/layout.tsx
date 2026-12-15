import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
    title: { default: "NELO Robotics | Robot design and simulation", template: "%s | NELO Robotics" },
    description: "Describe a robot in RSS, simulate it with STACC and evaluate motion with NIL in NELO Studio.",
    icons: { icon: "/logo.png" },
    openGraph: { images: [{ url: "https://nelorobotics.tech/arm.webp", width: 1681, height: 936, alt: "Illustration of an articulated robot arm" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <html lang="en"><body>{children}</body></html>;
}
