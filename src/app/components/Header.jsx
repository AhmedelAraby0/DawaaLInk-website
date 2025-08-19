"use client"

import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "../components/ui/button"
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/translations/translations'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { language, toggleLanguage } = useLanguage()
  const t = translations[language].header
  const isRTL = language === 'ar'

  const navigationLinks = [
    { name: language === 'ar' ? 'الرئيسية' : 'Home', href: "#home" },
    { name: t.about, href: "#about" },
    { name: language === 'ar' ? 'المميزات' : 'Features', href: "#features" },
    { name: language === 'ar' ? 'اتصل بنا' : 'Contact', href: "#contact" }
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between h-16 ${isRTL ? 'flex-row-reverse' : ''}`}>
          
          {/* Logo */}
          <h1 className="text-2xl font-bold gradient-text">
            {t.logo}
          </h1>

          {/* Desktop Navigation */}
          <nav className={`hidden md:flex items-center ${isRTL ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
            {navigationLinks.map((link, index) => (
              <a 
                key={index}
                href={link.href} 
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className={`hidden md:flex items-center ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={toggleLanguage}
              className={`${isRTL ? 'flex-row-reverse' : ''}`}
            >
              <Globe className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {language === "en" ? "العربية" : "English"}
            </Button>
            
            <Button>
              {t.register}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="md:hidden" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navigationLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href} 
                  className={`text-gray-700 hover:text-primary-600 font-medium transition-colors ${isRTL ? 'text-right' : 'text-left'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              
              {/* Mobile Actions */}
              <div className={`flex items-center justify-between pt-4 border-t border-gray-200 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={toggleLanguage}
                  className={`${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <Globe className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {language === "en" ? "العربية" : "English"}
                </Button>
                
                <Button onClick={() => setIsMenuOpen(false)}>
                  {t.register}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
} 