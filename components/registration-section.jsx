"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function RegistrationSection() {
  const [formData, setFormData] = useState({
    role: "",
    contact_phone: "",
    city: "",
    pharmacy_name: "",
    address: "",
    license_number: "",
    provider_name: "",
    warehouse_address: "",
  })

  const [files, setFiles] = useState({
    license_file: null,
    operation_license: null,
    registration_doc: null,
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const cities = ["Cairo", "Alexandria", "Giza", "Mansoura", "Tanta", "Aswan", "Luxor", "Suez"]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleFileChange = (name, file) => {
    setFiles((prev) => ({ ...prev, [name]: file }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.role) newErrors.role = "This field is required"
    if (!formData.contact_phone) newErrors.contact_phone = "This field is required"
    if (!formData.city) newErrors.city = "This field is required"

    if (formData.role === "Pharmacy") {
      if (!formData.pharmacy_name) newErrors.pharmacy_name = "This field is required"
      if (!formData.address) newErrors.address = "This field is required"
      if (!formData.license_number) newErrors.license_number = "This field is required"
      if (!files.license_file) newErrors.license_file = "This field is required"
      if (!files.operation_license) newErrors.operation_license = "This field is required"
    } else if (formData.role === "Provider") {
      if (!formData.provider_name) newErrors.provider_name = "This field is required"
      if (!formData.warehouse_address) newErrors.warehouse_address = "This field is required"
      if (!files.registration_doc) newErrors.registration_doc = "This field is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setShowSuccess(true)
    setFormData({
      role: "",
      contact_phone: "",
      city: "",
      pharmacy_name: "",
      address: "",
      license_number: "",
      provider_name: "",
      warehouse_address: "",
    })
    setFiles({
      license_file: null,
      operation_license: null,
      registration_doc: null,
    })
    setIsSubmitting(false)
    setTimeout(() => setShowSuccess(false), 5000)
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Join thousands of pharmacies and providers already using DwaaLink to streamline their operations.
              </p>
            </div>

            <div className="space-y-4">
              {["Free registration", "Quick verification process", "24/7 customer support"].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Join DwaaLink Network</h3>
              <p className="text-gray-600">Register as a pharmacy or provider</p>
            </div>

            {showSuccess && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 text-center font-medium">
                  Registration successful! We'll contact you soon for verification.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Account Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {["Pharmacy", "Provider"].map((role) => (
                    <label
                      key={role}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.role === role
                          ? "border-primary-500 bg-primary-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={role}
                        checked={formData.role === role}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className="flex items-center">
                        <div
                          className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                            formData.role === role ? "border-primary-500" : "border-gray-300"
                          }`}
                        >
                          {formData.role === role && <div className="w-3 h-3 rounded-full bg-primary-500"></div>}
                        </div>
                        <span className="font-medium text-gray-900">{role}</span>
                      </div>
                    </label>
                  ))}
                </div>
                {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone/Email <span className="text-red-500">*</span>
                  </label>
                  <Input
                    name="contact_phone"
                    value={formData.contact_phone}
                    onChange={handleInputChange}
                    placeholder="01234567890 or email@example.com"
                    className={errors.contact_phone ? "border-red-300" : ""}
                  />
                  {errors.contact_phone && <p className="mt-1 text-sm text-red-600">{errors.contact_phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      errors.city ? "border-red-300" : "border-gray-300"
                    }`}
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
                </div>
              </div>

              {formData.role === "Pharmacy" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pharmacy Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      name="pharmacy_name"
                      value={formData.pharmacy_name}
                      onChange={handleInputChange}
                      className={errors.pharmacy_name ? "border-red-300" : ""}
                    />
                    {errors.pharmacy_name && <p className="mt-1 text-sm text-red-600">{errors.pharmacy_name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.address ? "border-red-300" : "border-gray-300"
                      }`}
                    />
                    {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      License Number <span className="text-red-500">*</span>
                    </label>
                    <Input
                      name="license_number"
                      value={formData.license_number}
                      onChange={handleInputChange}
                      className={errors.license_number ? "border-red-300" : ""}
                    />
                    {errors.license_number && <p className="mt-1 text-sm text-red-600">{errors.license_number}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      License File <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange("license_file", e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    {errors.license_file && <p className="mt-1 text-sm text-red-600">{errors.license_file}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Operation License <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange("operation_license", e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    {errors.operation_license && (
                      <p className="mt-1 text-sm text-red-600">{errors.operation_license}</p>
                    )}
                  </div>
                </div>
              )}

              {formData.role === "Provider" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      name="provider_name"
                      value={formData.provider_name}
                      onChange={handleInputChange}
                      className={errors.provider_name ? "border-red-300" : ""}
                    />
                    {errors.provider_name && <p className="mt-1 text-sm text-red-600">{errors.provider_name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Warehouse Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="warehouse_address"
                      value={formData.warehouse_address}
                      onChange={handleInputChange}
                      rows={3}
                      className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                        errors.warehouse_address ? "border-red-300" : "border-gray-300"
                      }`}
                    />
                    {errors.warehouse_address && (
                      <p className="mt-1 text-sm text-red-600">{errors.warehouse_address}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Registration Document <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileChange("registration_doc", e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    {errors.registration_doc && <p className="mt-1 text-sm text-red-600">{errors.registration_doc}</p>}
                  </div>
                </div>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting || !formData.role}>
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  <>
                    Register Now
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>

              <p className="text-sm text-gray-500 text-center">
                By registering, you agree to our{" "}
                <a href="#" className="text-primary-600 hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-primary-600 hover:underline">
                  Privacy Policy
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
