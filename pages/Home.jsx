import React from "react";
import Counter from "../components/Counter";
import FAQSection from "../components/FAQSection";
import EmergencyBanner from "../components/EmergencyBanner";
import MapEmbed from "../components/MapEmbed";
import DoctorList from "../components/DoctorList";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import NewsletterSignup from "../components/NewsLetterSignup"; 
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
      <EmergencyBanner />

      <section className="text-center py-20 px-4">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Hospital</h1>
        <p className="max-w-2xl mx-auto">
          Providing compassionate healthcare with advanced facilities and experienced professionals.
        </p>
      </section>

      <Counter />
      <FAQSection />
      <MapEmbed />
      <DoctorList />
<TestimonialsCarousel />
<NewsletterSignup />
<Footer />


    </div>
  );
};

export default Home;
