import { BookingProvider } from '@/context/BookingContext';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CredibilityBar } from '@/components/CredibilityBar';
import { Positioning } from '@/components/Positioning';
import { Approach } from '@/components/Approach';
import { Treatments } from '@/components/Treatments';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Championship } from '@/components/Championship';
import { Method } from '@/components/Method';
import { Testimonials } from '@/components/Testimonials';
import { BookingCTA } from '@/components/BookingCTA';
import { Footer } from '@/components/Footer';
import { BookingModal } from '@/components/BookingModal';

export default function App() {
  return (
    <BookingProvider>
      {/* Atmospheric grain, behind everything */}
      <div className="grain-overlay" aria-hidden="true" />

      <div className="relative z-10">
        <Header />

        <main id="main">
          <Hero />
          <CredibilityBar />
          <Positioning />
          <Approach />
          <Treatments />
          <About />
          <Experience />
          <Championship />
          <Method />
          <Testimonials />
          <BookingCTA />
        </main>

        <Footer />
      </div>

      {/* Booking modal (Option A). Lives at the root so it overlays everything. */}
      <BookingModal />
    </BookingProvider>
  );
}
