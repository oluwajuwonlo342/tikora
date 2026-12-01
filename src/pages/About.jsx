
/* ABOUT PAGE */
.about-page {
  --about-accent: #f5a623;
  --about-dark: #101014;
  --about-muted: #777783;
  overflow: hidden;
  background: #fff;
  color: var(--about-dark);
}

.about-page * {
  box-sizing: border-box;
}

.about-page .container {
  width: min(1160px, 90%);
  margin-inline: auto;
}

/* HERO */
.about-hero {
  min-height: 540px;
  padding: 90px max(5%, calc((100% - 1160px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 85% 40%, rgba(245,166,35,.18), transparent 30%),
    linear-gradient(120deg, #101014, #191921);
  color: white;
}

.about-hero-content {
  max-width: 680px;
  position: relative;
  z-index: 2;
}

.about-eyebrow,
.about-section-label {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--about-accent);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
}

.about-hero h1 {
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.08;
  letter-spacing: -2.5px;
  margin: 25px 0;
  font-weight: 850;
}

.about-hero h1 span,
.about-intro h2 span,
.about-section-heading h2 span,
.about-benefits h2 span,
.about-cta h2 span {
  color: var(--about-accent);
}

.about-hero p {
  max-width: 570px;
  color: #c6c6cf;
  font-size: 16px;
  line-height: 1.9;
  margin-bottom: 30px;
}

.about-hero-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 15px 23px;
  border-radius: 9px;
  background: var(--about-accent);
  color: #171717;
  font-weight: 800;
  text-decoration: none;
  transition: transform .3s ease, box-shadow .3s ease;
}

.about-hero-cta:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(245,166,35,.25);
}

/* HERO DECORATION */
.about-hero-decoration {
  width: 310px;
  height: 310px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  position: relative;
}

.about-hero-icon {
  width: 160px;
  height: 160px;
  display: grid;
  place-items: center;
  color: var(--about-accent);
  background: rgba(255,255,255,.06);
  border: 1px solid rgba(255,255,255,.14);
  border-radius: 38px;
  transform: rotate(-12deg);
  box-shadow: 0 25px 70px rgba(0,0,0,.3);
}

.about-orbit {
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(245,166,35,.25);
  border-radius: 50%;
  animation: aboutSpin 18s linear infinite;
}

.orbit-two {
  inset: 38px;
  border-style: dashed;
  animation-direction: reverse;
  animation-duration: 25s;
}

.floating-icon {
  position: absolute;
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  color: var(--about-accent);
  background: #25252e;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 15px;
  animation: aboutFloat 4s ease-in-out infinite;
}

.floating-one {
  top: 20px;
  right: 30px;
}

.floating-two {
  bottom: 25px;
  left: 20px;
  animation-delay: 1s;
}

/* INTRODUCTION */
.about-intro {
  padding-block: 110px;
  display: grid;
  grid-template-columns: .65fr 1.5fr;
  gap: 60px;
}

.about-intro-label span {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #9a9aa4;
}

.about-intro h2,
.about-section-heading h2,
.about-benefits h2,
.about-cta h2 {
  font-size: clamp(32px, 4vw, 49px);
  line-height: 1.15;
  letter-spacing: -1.5px;
  margin: 0 0 24px;
}

.about-intro h2 span {
  color: #a0a0aa;
}

.about-intro p,
.about-section-heading p,
.about-benefits-content > p,
.about-cta p {
  color: var(--about-muted);
  font-size: 15px;
  line-height: 1.9;
}

/* MISSION */
.about-mission {
  padding-bottom: 100px;
}

.about-mission-card {
  padding: 65px;
  border-radius: 24px;
  background:
    radial-gradient(circle at 90% 10%, rgba(245,166,35,.13), transparent 35%),
    #111116;
  color: white;
}

.about-section-icon {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  margin-bottom: 30px;
  border-radius: 16px;
  color: var(--about-accent);
  background: rgba(245,166,35,.12);
}

.about-mission h2 {
  max-width: 700px;
  margin: 20px 0;
  font-size: clamp(30px, 4vw, 46px);
  line-height: 1.2;
}

.about-mission h2 span {
  color: var(--about-accent);
}

.about-mission p {
  max-width: 780px;
  color: #b8b8c2;
  font-size: 15px;
  line-height: 1.9;
}

/* FEATURES */
.about-features-section {
  padding-block: 30px 110px;
}

.about-section-heading {
  max-width: 650px;
  margin-bottom: 45px;
}

.about-section-heading h2 {
  margin-top: 18px;
}

.about-section-heading h2 span {
  display: block;
}

.about-features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.about-feature {
  min-height: 280px;
  padding: 30px 24px;
  position: relative;
  overflow: hidden;
  border: 1px solid #ececf0;
  border-radius: 17px;
  background: white;
  transition: transform .35s ease, box-shadow .35s ease;
}

.about-feature:hover {
  transform: translateY(-9px);
  box-shadow: 0 20px 45px rgba(0,0,0,.08);
}

.about-feature-icon {
  width: 62px;
  height: 62px;
  display: grid;
  place-items: center;
  color: #d88d0d;
  background: #fff5e2;
  border-radius: 16px;
  margin-bottom: 25px;
}

.about-feature-number {
  position: absolute;
  top: 25px;
  right: 22px;
  color: #e8e8ed;
  font-size: 23px;
  font-weight: 900;
}

.about-feature h3 {
  font-size: 18px;
  margin-bottom: 13px;
}

.about-feature p {
  color: var(--about-muted);
  font-size: 13px;
  line-height: 1.8;
}

/* BENEFITS */
.about-benefits {
  padding-block: 70px 110px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 70px;
}

.about-benefits h2 {
  margin-top: 18px;
}

.about-benefits ul {
  list-style: none;
  padding: 0;
  margin: 30px 0 0;
  display: grid;
  gap: 17px;
}

.about-benefits li {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #42424b;
  font-size: 14px;
  font-weight: 600;
}

.about-benefits li svg {
  flex-shrink: 0;
  color: #d88d0d;
}

.about-benefits-visual {
  min-height: 370px;
  display: grid;
  place-items: center;
  padding: 30px;
  border-radius: 25px;
  background:
    radial-gradient(circle at center, rgba(245,166,35,.2), transparent 60%),
    #17171e;
}

.about-ticket-card {
  width: min(100%, 360px);
  padding: 28px;
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 20px;
  background: linear-gradient(145deg, #292933, #17171e);
  color: white;
  box-shadow: 0 25px 60px rgba(0,0,0,.3);
  transform: rotate(-4deg);
  transition: transform .4s ease;
}

.about-ticket-card:hover {
  transform: rotate(0) translateY(-8px);
}

.about-ticket-top,
.about-ticket-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.about-ticket-top {
  color: var(--about-accent);
  font-weight: 900;
  letter-spacing: 3px;
}

.about-ticket-middle {
  padding-block: 45px;
  border-bottom: 1px dashed #666;
}

.about-ticket-middle span {
  color: #aaa;
  font-size: 10px;
  letter-spacing: 2px;
}

.about-ticket-middle h3 {
  font-size: 27px;
  line-height: 1.2;
  margin: 13px 0 0;
}

.about-ticket-bottom {
  justify-content: flex-start;
  gap: 20px;
  padding-top: 23px;
  color: var(--about-accent);
}

.about-ticket-bottom div {
  display: grid;
  gap: 7px;
}

.about-ticket-bottom strong {
  font-size: 12px;
  letter-spacing: 1px;
}

.about-ticket-bottom span {
  font-size: 10px;
  color: #aaa;
}

/* CTA */
.about-cta {
  margin-bottom: 100px;
  padding: 75px 50px;
  border-radius: 25px;
  text-align: center;
  color: white;
  background:
    radial-gradient(circle at 15% 100%, rgba(245,166,35,.15), transparent 35%),
    #111116;
}

.about-cta-content {
  max-width: 650px;
  margin: auto;
}

.about-cta h2 {
  margin-top: 20px;
}

.about-cta p {
  color: #b8b8c2;
  margin-bottom: 30px;
}

/* ANIMATIONS */
@keyframes aboutSpin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes aboutFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-13px);
  }
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .about-hero {
    min-height: auto;
  }

  .about-hero-decoration {
    width: 240px;
    height: 240px;
  }

  .about-features-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .about-benefits {
    gap: 35px;
  }
}

@media (max-width: 650px) {
  .about-hero {
    padding: 80px 6%;
    flex-direction: column;
    align-items: flex-start;
  }

  .about-hero h1 {
    letter-spacing: -1.5px;
  }

  .about-hero-decoration {
    align-self: center;
    margin-top: 15px;
  }

  .about-intro {
    padding-block: 75px;
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .about-mission-card {
    padding: 35px 25px;
  }

  .about-features-grid {
    grid-template-columns: 1fr;
  }

  .about-feature {
    min-height: auto;
  }

  .about-benefits {
    grid-template-columns: 1fr;
    padding-block: 50px 80px;
  }

  .about-benefits-visual {
    min-height: 300px;
    padding: 20px;
  }

  .about-cta {
    padding: 55px 24px;
    margin-bottom: 65px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-page *,
  .about-page *::before,
  .about-page *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
