"use client"

import { useState } from "react"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState("en")

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold gradient-text">DwaaLink</h1>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium">
              About
            </a>
            <a href="#features" className="text-gray-700 hover:text-primary-600 font-medium">
              Features
            </a>
            <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium">
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={() => setLanguage(language === "en" ? "ar" : "en")}>
              <Globe className="w-4 h-4 mr-2" />
              {language === "en" ? "العربية" : "English"}
            </Button>
            <Button>Get Started</Button>
          </div>

          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium">
                About
              </a>
              <a href="#features" className="text-gray-700 hover:text-primary-600 font-medium">
                Features
              </a>
              <a href="#contact" className="text-gray-700 hover:text-primary-600 font-medium">
                Contact
              </a>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <Button variant="ghost" size="sm" onClick={() => setLanguage(language === "en" ? "ar" : "en")}>
                  <Globe className="w-4 h-4 mr-2" />
                  {language === "en" ? "العربية" : "English"}
                </Button>
                <Button>Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
