import Hero from "@/components/Hero";
import Beliefs from "@/components/Beliefs";
import Schedule from "@/components/Schedule";
import Accessibility from "@/components/Accessibility";
import LiveCTA from "@/components/LiveCTA";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function HomePage() {
    return (
        <main>
            <Hero />
            <Beliefs />
            <Schedule />
            <Accessibility />
            <LiveCTA />
            <Location />
            <Footer />
        </main>
    );
}