
import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  ShieldCheck,
  Zap,
  Ticket,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ScanLine,
  TrendingUp
} from 'lucide-react';

import './About.css';

const features = [
  {
    icon: Ticket,
    title: 'Effortless Ticketing',
    description:
      'Discover exciting experiences, book your tickets, and get ready for unforgettable moments. Tikora makes the entire process simple.'
  },
  {
    icon: ShieldCheck,
    title: 'Secure Transactions',
    description:
      'Our Paystack-powered checkout helps protect payment transactions, giving you a safer and more reliable ticket-buying experience.'
  },
  {
    icon: Zap,
    title: 'Instant QR Tickets',
    description:
      'Receive digital tickets with QR codes and enjoy convenient event entry without the hassle of printing paper tickets.'
  },
  {
    icon: Users,
    title: 'Organizer Empowerment',
    description:
      'Create events, manage ticket sales, monitor revenue, and verify attendees with tools designed to simplify event management.'
  }
];

const benefits = [
  'Discover events worth experiencing',
  'Convenient online ticket purchasing',
  'Digital tickets with QR verification',
  'Event creation and management tools',
  'Simplified attendee check-in'
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Tikora | Discover, Create & Experience Events</title>

        <meta
          name="description"
          content="Discover Tikora, an event ticketing platform connecting event lovers with unforgettable experiences while giving organizers tools to create and manage events."
        />

        <meta
          name="keywords"
          content="About Tikora, event ticketing platform Nigeria, buy event tickets, create events, online ticket booking, event management"
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://tikora.onrender.com/about"
        />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="About Tikora | Your Gateway to Unforgettable Experiences"
        />
        <meta
          property="og:description"
          content="Discover events, secure your tickets, and create memorable experiences with Tikora."
        />
        <meta
          property="og:url"
          content="https://tikora.onrender.com/about"
        />
        <meta property="og:site_name" content="Tikora" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Tikora" />
        <meta
          name="twitter:description"
          content="Connecting people to experiences and empowering event organizers."
        />
      </Helmet>

      <main className="about-page">

        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-eyebrow">
              <Sparkles size={16} />
              MORE THAN JUST TICKETING
            </span>

            <h1>
              Every Great Experience
              <br />
              <span>Starts With Tikora.</span>
            </h1>

            <p>
              We connect people to the moments that matter. From concerts
              and festivals to conferences and special gatherings, Tikora
              makes discovering, creating, and experiencing events easier.
            </p>

            <a href="/events" className="about-hero-cta">
              Explore Events <ArrowRight size={18} />
            </a>
          </div>

          <div className="about-hero-decoration" aria-hidden="true">
            <div className="about-orbit orbit-one"></div>
            <div className="about-orbit orbit-two"></div>

            <div className="about-hero-icon">
              <Ticket size={76} />
            </div>

            <span className="floating-icon floating-one">
              <Zap size={23} />
            </span>

            <span className="floating-icon floating-two">
              <ScanLine size={23} />
            </span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="about-intro container">
          <div className="about-intro-label">
            <span>WHO WE ARE</span>
          </div>

          <div className="about-intro-content">
            <h2>
              Making every event
              <span> easier to experience.</span>
            </h2>

            <p>
              Tikora is an event ticketing and discovery platform built
              to bring event organizers and attendees closer together.
              We believe great experiences should begin with excitement,
              not complicated booking processes.
            </p>

            <p>
              Whether you're looking for your next unforgettable outing
              or planning an event of your own, Tikora gives you the tools
              to make it happen.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="about-mission container">
          <div className="about-mission-card">
            <div className="about-section-icon">
              <TrendingUp size={28} />
            </div>

            <span className="about-section-label">OUR MISSION</span>

            <h2>
              Creating connections through
              <span> unforgettable experiences.</span>
            </h2>

            <p>
              Our mission is to simplify event discovery and ticketing,
              make event entry more efficient, and equip organizers with
              accessible tools to manage successful events. We want
              everyone to spend less time worrying about logistics and
              more time creating memories.
            </p>
          </div>
        </section>

        {/* FEATURES */}
        <section className="about-features-section container">
          <div className="about-section-heading">
            <span className="about-section-label">WHY TIKORA?</span>

            <h2>
              Everything you need.
              <span> One platform.</span>
            </h2>

            <p>
              We've brought the essential parts of event ticketing and
              management together to make every step easier.
            </p>
          </div>

          <div className="about-features-grid">
            {features.map((feature, index) => {
              const FeatureIcon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="about-feature"
                  style={{
                    animationDelay: `${index * 120}ms`
                  }}
                >
                  <div className="about-feature-icon">
                    <FeatureIcon size={30} />
                  </div>

                  <span className="about-feature-number">
                    0{index + 1}
                  </span>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* BENEFITS */}
        <section className="about-benefits container">
          <div className="about-benefits-content">
            <span className="about-section-label">
              THE TIKORA EXPERIENCE
            </span>

            <h2>
              Less hassle.
              <span> More experiences.</span>
            </h2>

            <p>
              From finding an event to checking in at the venue,
              Tikora is designed to make the journey straightforward.
            </p>

            <ul>
              {benefits.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={19} />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-benefits-visual">
            <div className="about-ticket-card">
              <div className="about-ticket-top">
                <span>TIKORA</span>
                <Ticket size={23} />
              </div>

              <div className="about-ticket-middle">
                <span>DIGITAL EVENT ACCESS</span>
                <h3>Your next experience awaits.</h3>
              </div>

              <div className="about-ticket-bottom">
                <ScanLine size={62} />

                <div>
                  <strong>SCAN & ENTER</strong>
                  <span>Simple. Secure. Seamless.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ORGANIZER CTA */}
        <section className="about-cta container">
          <div className="about-cta-content">
            <span className="about-section-label">
              HAVE AN EVENT IN MIND?
            </span>

            <h2>
              Your event deserves
              <span> to be experienced.</span>
            </h2>

            <p>
              Bring your ideas to life, reach your audience, and manage
              your event with Tikora.
            </p>

            <a href="/register" className="about-hero-cta">
              Start Creating Events <ArrowRight size={18} />
            </a>
          </div>
        </section>

      </main>
    </>
  );
};

export default About;
