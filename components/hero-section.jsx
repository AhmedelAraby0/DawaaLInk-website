import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section id="home" className="pt-16 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transform Your Business with <span className="gradient-text">DwaaLink</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Connect, grow, and scale your business with our innovative platform. Join thousands of successful
                businesses already using DwaaLink.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-gray-700">Easy integration with existing systems</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-gray-700">Advanced analytics and reporting</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <span className="text-gray-700">24/7 customer support</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <img src="/app-store-download-button.png" alt="Download on App Store" className="h-12 w-auto" />
              <img src="/google-play-download-button.png" alt="Get it on Google Play" className="h-12 w-auto" />
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto w-80 h-96 bg-gray-900 rounded-3xl p-2 shadow-2xl">
              <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                <div className="relative w-full h-full">
                  <div className="flex animate-slide w-[500%] h-full">
                    <img
                      src="/modern-business-dashboard.png"
                      alt="Business Dashboard"
                      className="w-1/5 h-full object-cover"
                    />
                    <img
                      src="/mobile-analytics-charts.png"
                      alt="Analytics View"
                      className="w-1/5 h-full object-cover"
                    />
                    <img
                      src="/team-collaboration-interface.png"
                      alt="Team Collaboration"
                      className="w-1/5 h-full object-cover"
                    />
                    <img
                      src="/customer-management-system.png"
                      alt="Customer Management"
                      className="w-1/5 h-full object-cover"
                    />
                    <img src="/project-tracking-app.png" alt="Project Tracking" className="w-1/5 h-full object-cover" />
                  </div>
                </div>
              </div>
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-full"></div>
            </div>

            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-8 h-8 bg-primary-500 rounded-full"></div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-10 h-10 bg-primary-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
