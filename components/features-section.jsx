import { BarChart3, Globe, Lock, Smartphone, Users, Zap } from "lucide-react"

export default function FeaturesSection() {
  const features = [
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Get detailed insights into your business performance with comprehensive analytics and reporting tools.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Expand your business globally with multi-language support and international payment processing.",
    },
    {
      icon: Lock,
      title: "Secure Platform",
      description: "Enterprise-grade security with end-to-end encryption and compliance with industry standards.",
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Fully responsive design with native mobile apps for iOS and Android platforms.",
    },
    {
      icon: Users,
      title: "Team Management",
      description: "Collaborate effectively with role-based access control and team management features.",
    },
    {
      icon: Zap,
      title: "Fast Performance",
      description: "Lightning-fast loading times and real-time updates powered by modern infrastructure.",
    },
  ]

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Powerful Features for Your Business</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to manage, grow, and scale your business operations in one comprehensive platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div key={index} className="group hover:bg-gray-50 rounded-xl p-6 transition-colors">
                <div className="w-12 h-12 bg-primary-100 group-hover:bg-primary-200 rounded-lg flex items-center justify-center mb-4 transition-colors">
                  <IconComponent className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
