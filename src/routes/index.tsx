import { createFileRoute } from "@tanstack/react-router";
import { useState, lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import { I18nProvider, useI18n } from "@/lib/i18n";
import LoadingScreen from "@/components/LoadingScreen";
import LanguageSelect from "@/components/LanguageSelect";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DesignPrompt from "@/components/DesignPrompt";
import Services from "@/components/Services";
import FloatingButtons from "@/components/FloatingButtons";

const PromoBanner = lazy(() => import("@/components/PromoBanner"));
const WhyChooseUs = lazy(() => import("@/components/WhyChooseUs"));
const DesignSearch = lazy(() => import("@/components/DesignSearch"));
const Gallery = lazy(() => import("@/components/Gallery"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const BookAppointment = lazy(() => import("@/components/BookAppointment"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

export const Route = createFileRoute("/")({
  component: () => (
    <I18nProvider>
      <App />
    </I18nProvider>
  ),
});

function App() {
  const [loaded, setLoaded] = useState(false);
  const { chosen } = useI18n();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DesignPrompt />
        <Services />
        <Suspense fallback={null}>
          <PromoBanner />
          <WhyChooseUs />
          <DesignSearch />
          <Gallery />
          <Testimonials />
          <BookAppointment />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <FloatingButtons />

      <AnimatePresence>
        {!loaded && <LoadingScreen key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>
      <AnimatePresence>
        {loaded && !chosen && <LanguageSelect key="lang" />}
      </AnimatePresence>
    </>
  );
}
