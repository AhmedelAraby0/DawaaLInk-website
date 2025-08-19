"use client";
import { CheckCircle, Users, Zap, Shield } from "lucide-react"
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/translations/translations';

export default function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language].about;
  const isRTL = language === 'ar';

  const featureIcons = [Users, Zap, Shield];

  return (
    <section id="about" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title text-gray-900 mb-4 text-center">
            {t.title}
          </h2>
          <p className="section-subtitle text-gray-600 max-w-3xl mx-auto text-center">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {t.features.map((feature, index) => {
            const IconComponent = featureIcons[index];
            return (
              <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-6 ${isRTL ? 'mr-auto' : 'ml-auto md:ml-0'}`}>
                  <IconComponent className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className={`card-title text-gray-900 mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {feature.title}
                </h3>
                <p className={`card-text text-gray-600 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
          <div className={`grid lg:grid-cols-2 gap-12 items-center ${isRTL ? 'lg:grid-flow-col-reverse' : ''}`}>
            <div>
              <h3 className={`card-title text-gray-900 mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                {t.businessSection.title}
              </h3>
              <div className="space-y-4">
                {t.businessSection.points.map((point, index) => (
                  <div key={index} className={`flex items-start ${isRTL ? 'space-x-reverse space-x-3' : 'space-x-3'}`}>
                    <CheckCircle className="w-6 h-6 text-primary-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className={`feature-title text-gray-900 ${isRTL ? 'text-right' : 'text-left'}`}>
                        {point.title}
                      </h4>
                      <p className={`feature-text text-gray-600 ${isRTL ? 'text-right' : 'text-left'}`}>
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="/images/manage.jpg"
                alt="Business Analytics Dashboard"
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}