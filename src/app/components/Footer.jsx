"use client";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/translations/translations';

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;
  const isRTL = language === 'ar';

  const socialIcons = [
    { icon: Facebook, name: t.social.facebook, href: "#" },
    { icon: Twitter, name: t.social.twitter, href: "#" },
    { icon: Linkedin, name: t.social.linkedin, href: "#" },
    { icon: Instagram, name: t.social.instagram, href: "#" }
  ];

  const contactInfo = [
    { icon: Mail, text: t.contact.email, href: `mailto:${t.contact.email}` },
    { icon: Phone, text: t.contact.phone, href: `tel:${t.contact.phone}` },
    { icon: MapPin, text: t.contact.location, href: "#" }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Grid - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Company Info */}
          <div className="space-y-4">
            <h3 className={`card-title gradient-text ${isRTL ? 'text-right' : 'text-left'}`}>
              DwaaLink
            </h3>
            <p className={`text-gray-300 card-text ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.description}
            </p>
            <div className={`flex ${isRTL ? 'justify-end space-x-reverse space-x-4' : 'justify-start space-x-4'}`}>
              {socialIcons.map(({ icon: Icon, name, href }, index) => (
                <a 
                  key={index} 
                  href={href} 
                  className="text-gray-400 hover:text-primary-500 transition-colors"
                  aria-label={name}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className={`footer-title text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.quickLinks.title}
            </h4>
            <div className="space-y-3">
              {t.quickLinks.items.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className={`block text-gray-300 hover:text-primary-500 transition-colors footer-link ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <h4 className={`footer-title text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.services.title}
            </h4>
            <div className="space-y-3">
              {t.services.items.map((service, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className={`block text-gray-300 hover:text-primary-500 transition-colors footer-link ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-4">
            <h4 className={`footer-title text-white ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.contact.title}
            </h4>
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, text, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className={`flex items-center transition-colors hover:text-primary-500 footer-link ${
                    isRTL ? 'space-x-reverse space-x-3 justify-end' : 'space-x-3'
                  }`}
                >
                  <Icon className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  <span className="text-gray-300">{text}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className={`flex flex-col md:flex-row justify-between items-center ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <p className={`text-gray-400 footer-link ${isRTL ? 'text-right' : 'text-left'}`}>
              {t.legal.copyright}
            </p>
            <div className={`flex mt-4 md:mt-0 ${isRTL ? 'space-x-reverse space-x-6' : 'space-x-6'}`}>
              <a 
                href="#privacy" 
                className="text-gray-400 hover:text-primary-500 footer-link transition-colors"
              >
                {t.legal.privacyPolicy}
              </a>
              <a 
                href="#terms" 
                className="text-gray-400 hover:text-primary-500 footer-link transition-colors"
              >
                {t.legal.termsOfService}
              </a>
              <a 
                href="#cookies" 
                className="text-gray-400 hover:text-primary-500 footer-link transition-colors"
              >
                {t.legal.cookiePolicy}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}