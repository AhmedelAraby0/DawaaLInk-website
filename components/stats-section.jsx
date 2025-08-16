export default function StatsSection() {
  const stats = [
    { number: "30k+", label: "Active Users", sublabel: "Growing daily" },
    { number: "2k+", label: "Businesses", sublabel: "Trust our platform" },
    { number: "60k+", label: "Transactions", sublabel: "Processed monthly" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-500">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
