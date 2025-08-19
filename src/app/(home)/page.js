"use client";
import Layout from '../components/Layout';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import RegistrationForm from '../components/RegistrationForm';
import PrivacyPolicy from '../components/PrivacyPolicy';
import FeaturesSection from '../components/FeaturesSection';
import PartnersSection from '../components/PartnersSection';
export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
       <PartnersSection />
      <RegistrationForm />
      <PrivacyPolicy />
    </Layout>
  );
}