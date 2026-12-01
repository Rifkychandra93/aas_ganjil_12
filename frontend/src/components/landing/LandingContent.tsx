import LandingNavbar from './Navbar/LandingNavbar'
import HeroSection from './Hero/HeroSection'
import EventsPreviewSection from './Events/EventsPreviewSection'
import FeaturesSection from './Features/FeaturesSection'
import HowItWorksSection from './HowItWorks/HowItWorksSection'
import CTASection from './CTA/CTASection'
import LandingFooter from './Footer/LandingFooter'

export default function LandingContent() {
  return (
    <div className="min-h-screen bg-[#F8F9FD] text-gray-800 font-sans overflow-x-clip">
      <LandingNavbar />
      <main>
        <HeroSection />
        <EventsPreviewSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <LandingFooter />
    </div>
  )
}
