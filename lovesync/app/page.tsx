import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import FAQ from "@/components/faq";
import HowItWorks from "@/components/how-it-works";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/cta";
import { DashboardPreview } from "@/components/landing/dashboard-preview";

export default function LandingPage() {
    return (
        <>
            <Header />
            <main className="bg-background min-h-screen">
                <Hero />
                <DashboardPreview />
                <Features />
                <HowItWorks />
                <FAQ />
                <FinalCta />
            </main>
            <Footer />
        </>
    );
}
