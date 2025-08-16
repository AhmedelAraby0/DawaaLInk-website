import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import StatsSection from "@/components/stats-section"
import AboutSection from "@/components/about-section"
import FeaturesSection from "@/components/features-section"
import PartnersSection from "@/components/partners-section"
import RegistrationSection from "@/components/registration-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <FeaturesSection />
      <PartnersSection />
      <RegistrationSection />
      <Footer />
    </main>
  )
}
