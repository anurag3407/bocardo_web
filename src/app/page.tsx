import SplashLoader from "@/components/SplashLoader";
import Hero from "@/components/Hero";
import HonestPrices from "@/components/HonestPrices";
import Features from "@/components/Features";
import AppDownload from "@/components/AppDownload";
import Footer from "@/components/Footer";
import MobileAppBar from "@/components/MobileAppBar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SplashLoader />
      <main className="flex-1">
        <Hero />
        <HonestPrices />
        <Features />
        <AppDownload />
      </main>
      <Footer />
      <MobileAppBar />
    </div>
  );
}
