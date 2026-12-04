import Image from "next/image";
import VideoPlaybackManager from "./video-playback-manager";
import RegistrationForm from "./registration-form";

const academyHighlights = [
  {
    number: "01",
    title: "Financial Market Education",
    description: "Build a clear foundation in financial markets and how they work.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Strategy-Based Learning",
    description: "Explore rule-based strategies and disciplined trading decisions.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Modern Trading Concepts",
    description: "Discover how automation and AI are shaping modern trading.",
    icon: "⌁",
  },
];

const topics = [
  {
    number: "01",
    title: "Algo Trading Fundamentals",
    detail: "Understand how automated trading works.",
    tag: "FOUNDATIONS",
    icon: "↗",
  },
  {
    number: "02",
    title: "Trading Algorithms",
    detail: "Learn how trading rules and strategies are developed.",
    tag: "STRATEGY DESIGN",
    icon: "⌁",
  },
  {
    number: "03",
    title: "Market Analysis",
    detail: "Explore data-driven trading approaches.",
    tag: "MARKET INSIGHTS",
    icon: "◎",
  },
  {
    number: "04",
    title: "AI in Trading",
    detail: "Discover the role of technology in modern trading.",
    tag: "TRADING TECHNOLOGY",
    icon: "✳",
  },
  {
    number: "05",
    title: "Risk Management",
    detail: "Understand risk control in automated trading.",
    tag: "RISK AWARENESS",
    icon: "◒",
  },
];

const benefits = [
  "Gain insights into automated trading.",
  "Understand technology-driven strategies.",
  "Explore systematic market analysis.",
  "Learn essential trading concepts.",
  "Get introduced to Algo Trading.",
];

const attendees = [
  { title: "Beginners interested in Algo Trading.", icon: "⚡" },
  { title: "Aspiring stock market traders.", icon: "↗" },
  { title: "Active market participants.", icon: "◉" },
  { title: "Individuals curious about automated strategies.", icon: "⌁" },
  { title: "Anyone interested in technology-driven trading.", icon: "✳" },
];

const featuredVideos = [
  { id: "WbmwBqrCsuM", title: "VectoraTrade Trading Academy video 1" },
  { id: "cwOJCslhrUM", title: "VectoraTrade Trading Academy video 2" },
];

const testimonialVideoIds = [
  "bzBl0lBPWWI",
  "iLx5CEINN3Y",
  "3iYFmBxqAwg",
  "bzBl0lBPWWI",
  "j3EujALO1KQ",
  "CSMUnPMokF0",
];

const practicalTradingExamples = [
  {
    src: "/trading-analysis/01.webp",
    width: 706,
    height: 782,
    alt: "Delta Exchange performance summary showing equity and realized P&L.",
    label: "Equity and realized P&L",
  },
  {
    src: "/trading-analysis/02.webp",
    width: 718,
    height: 708,
    alt: "Delta Exchange account summary with initial equity, current equity and realized P&L.",
    label: "Account performance",
  },
  {
    src: "/trading-analysis/03.webp",
    width: 764,
    height: 761,
    alt: "Trading account snapshot with a realized P&L chart.",
    label: "Performance snapshot",
  },
  {
    src: "/trading-analysis/04.webp",
    width: 706,
    height: 1479,
    alt: "Account analytics screen with a calendar heatmap and realized P&L chart.",
    label: "Account analytics",
  },
  {
    src: "/trading-analysis/05-cropped.webp",
    width: 330,
    height: 696,
    alt: "BTC contracts payoff screen showing projected profit and loss scenarios.",
    label: "BTC payoff scenario",
  },
  {
    src: "/trading-analysis/06-cropped.webp",
    width: 1206,
    height: 2472,
    alt: "BTC contracts payoff analysis with payoff ranges and position details.",
    label: "Payoff and risk view",
  },
  {
    src: "/trading-analysis/07-cropped.webp",
    width: 706,
    height: 672,
    alt: "Shared trading account summary with equity and realized P&L.",
    label: "Realized P&L summary",
  },
  {
    src: "/trading-analysis/08.webp",
    width: 820,
    height: 704,
    alt: "Trading account performance screenshot with a realized P&L chart.",
    label: "Performance overview",
  },
  {
    src: "/trading-analysis/09.webp",
    width: 724,
    height: 504,
    alt: "Account equity and realized P&L summary.",
    label: "Equity and P&L",
  },
  {
    src: "/trading-analysis/10.webp",
    width: 724,
    height: 396,
    alt: "Realized P&L chart from a trading account summary.",
    label: "Realized P&L detail",
  },
  {
    src: "/trading-analysis/11.webp",
    width: 820,
    height: 706,
    alt: "Trading account snapshot showing equity figures and realized P&L.",
    label: "Account snapshot",
  },
  {
    src: "/trading-analysis/12.webp",
    width: 820,
    height: 594,
    alt: "Trading account summary with a realized P&L graph.",
    label: "P&L overview",
  },
  {
    src: "/trading-analysis/13.webp",
    width: 724,
    height: 392,
    alt: "Realized P&L chart from a trading performance screenshot.",
    label: "P&L chart",
  },
  {
    src: "/trading-analysis/14.webp",
    width: 706,
    height: 790,
    alt: "Delta Exchange performance summary with equity and realized P&L.",
    label: "Performance summary",
  },
];

function RegisterCta({ label, align = "center" }: { label: string; align?: "center" | "left" }) {
  return (
    <div className={`section-cta${align === "left" ? " section-cta-left" : ""}`}>
      <a className="button button-gold" href="#registration-form">{label} <span>↗</span></a>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <VideoPlaybackManager />
      <div className="announcement">
        <div className="announcement-marquee" role="region" aria-label="Webinar announcements">
          <div className="announcement-track">
            <div className="announcement-group">
              <a className="announcement-item" href="#registration-form"><span className="announcement-message">EARN <span className="announcement-highlight">ALGO TRADING</span></span><span className="announcement-arrow" aria-hidden="true">↗</span></a>
              <span className="announcement-separator" aria-hidden="true">⚡</span>
              <a className="announcement-item" href="#registration-form"><span className="announcement-message">JOIN <span className="announcement-highlight">THE WEBINAR</span></span><span className="announcement-arrow" aria-hidden="true">↗</span></a>
              <span className="announcement-separator" aria-hidden="true">⚡</span>
              <a className="announcement-item" href="#registration-form"><span className="announcement-message"><span className="announcement-highlight">LIMITED</span> SEATS AVAILABLE</span><span className="announcement-arrow" aria-hidden="true">↗</span></a>
              <span className="announcement-separator" aria-hidden="true">⚡</span>
              <a className="announcement-item" href="#registration-form"><span className="announcement-message">LEARN <span className="announcement-highlight">ALGO TRADING</span></span><span className="announcement-arrow" aria-hidden="true">↗</span></a>
              <span className="announcement-separator" aria-hidden="true">⚡</span>
            </div>
            <div className="announcement-group" aria-hidden="true">
              <span className="announcement-item"><span className="announcement-message">EARN <span className="announcement-highlight">ALGO TRADING</span></span><span className="announcement-arrow">↗</span></span>
              <span className="announcement-separator">⚡</span>
              <span className="announcement-item"><span className="announcement-message">JOIN <span className="announcement-highlight">THE WEBINAR</span></span><span className="announcement-arrow">↗</span></span>
              <span className="announcement-separator">⚡</span>
              <span className="announcement-item"><span className="announcement-message"><span className="announcement-highlight">LIMITED</span> SEATS AVAILABLE</span><span className="announcement-arrow">↗</span></span>
              <span className="announcement-separator">⚡</span>
              <span className="announcement-item"><span className="announcement-message">LEARN <span className="announcement-highlight">ALGO TRADING</span></span><span className="announcement-arrow">↗</span></span>
              <span className="announcement-separator">⚡</span>
            </div>
          </div>
        </div>
      </div>

      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="VectoraTrade Trading Academy home">
          <Image
            className="brand-logo"
            src="/vectoratrade-banner.png"
            alt="VectoraTrade AI Trading Algorithm"
            width={1931}
            height={814}
            sizes="(max-width: 650px) 140px, (max-width: 900px) 180px, 220px"
            loading="eager"
          />
        </a>
        <nav>
          <a href="#about">About the academy</a>
          <a href="#learn">What you’ll learn</a>
          <a href="#audience">Who should attend</a>
          <a href="#registration-form">Register</a>
        </nav>
        <a className="nav-cta" href="#registration-form">Register for free <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> FREE LIVE WEBINAR</div>
          <h1>Discover the Power<br />of <em>Algorithmic Trading!</em></h1>
          <p className="hero-lede">Learn how Algo Trading works and explore how automated trading strategies can help you analyse financial markets more systematically.</p>
          <div className="webinar-details">
            <div className="webinar-detail"><span>DATE</span><strong>9 December 2026</strong></div>
            <div className="webinar-detail"><span>TIME</span><strong>8:00 PM</strong></div>
            <div className="webinar-detail"><span>MODE</span><strong>Live online session</strong></div>
          </div>
          <div className="hero-actions">
            <a className="button button-gold" href="#registration-form">Register for free <span>↗</span></a>
            <a className="text-link" href="#learn"><span className="play-small">↓</span> Explore what you’ll learn</a>
          </div>
          <div className="hero-note"><span className="note-line" /> Limited webinar seats — reserve your spot</div>
        </div>
        <div className="hero-art" aria-label="Webinar video">
          <div className="art-glow" />
          <div className="chart-label"><span className="live-dot" /> ALGO TRADING <b>WEBINAR VIDEO</b></div>
          <video className="hero-video" controls preload="metadata" playsInline aria-label="VectoraTrade Trading Academy webinar video">
            <source src="https://pandaece.com/wp-content/uploads/2026/12/6a43985d2f8844.23319260_IMG_7451.mp4" type="video/mp4" />
            Your browser does not support embedded videos.
          </video>
        </div>
        <div className="hero-index">LIVE / ONLINE</div>
      </section>

      <section className="ticker" aria-label="Academy highlights">
        <div className="ticker-inner">
          <div className="ticker-item">
            <span className="ticker-index">01</span>
            <span className="ticker-copy">Financial Market Education</span>
            <span className="ticker-icon" aria-hidden="true">⚡</span>
          </div>
          <div className="ticker-item">
            <span className="ticker-index">02</span>
            <span className="ticker-copy">Strategy-Based Learning</span>
            <span className="ticker-icon" aria-hidden="true">⚡</span>
          </div>
          <div className="ticker-item">
            <span className="ticker-index">03</span>
            <span className="ticker-copy">Modern Trading Concepts</span>
            <span className="ticker-icon" aria-hidden="true">⚡</span>
          </div>
        </div>
      </section>

      <section className="learning academy-section" id="about">
        <div className="learning-visual award-visual">
          <div className="award-image-frame">
            <Image
              src="https://coachraghavgupta.com/img/img/coachraghav.jpg"
              alt="Coach Raghav Gupta speaking at a live event"
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 650px) 100vw, 50vw"
            />
          </div>
          <div className="visual-caption"><span>LEARN WITH VECTORATRADE</span><b>Trading Academy</b></div>
        </div>
        <div className="learning-copy">
          <div className="section-kicker academy-kicker"><span>01</span><span className="section-icon" aria-hidden="true">✦</span> / ABOUT THE ACADEMY</div>
          <h2>Learn with<br /><em>VectoraTrade Trading Academy.</em></h2>
          <p>Explore financial market education through structured learning, trading concepts and strategy-based knowledge.</p>
          <div className="learning-points">
            {academyHighlights.map((highlight) => (
              <div key={highlight.number}>
                <span>{highlight.icon}</span>
                <p><b>{highlight.title}</b><small>{highlight.description}</small></p>
              </div>
            ))}
          </div>
          <RegisterCta align="left" label="Explore the Free Webinar" />
        </div>
      </section>

      <section className="media-section section-pad" aria-labelledby="academy-videos-title">
        <div className="program-heading">
          <div>
            <div className="section-kicker"><span>02</span><span className="section-icon" aria-hidden="true">▶</span> / WATCH</div>
            <h2 id="academy-videos-title">Academy <em>videos.</em></h2>
          </div>
          <p>Explore videos from VectoraTrade Trading Academy.</p>
        </div>
        <div className="video-grid">
          {featuredVideos.map((video) => (
            <div className="video-frame" key={video.id}>
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?enablejsapi=1`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ))}
        </div>
        <RegisterCta label="Join the Live Webinar" />
      </section>

      <section className="programs section-pad" id="learn">
        <div className="program-heading">
          <div>
            <div className="section-kicker"><span>03</span><span className="section-icon" aria-hidden="true">⚡</span> / WHAT WILL YOU LEARN?</div>
            <h2>Explore the world of<br /><em>Algorithmic Trading.</em></h2>
          </div>
          <p>Build your understanding of automated strategies, market analysis and trading technology.</p>
        </div>
        <div className="course-list">
          {topics.map((topic) => (
            <article className="course" key={topic.number}>
              <span className="course-number">{topic.number}</span>
              <span className="course-icon">{topic.icon}</span>
              <div className="course-main"><span className="course-tag">{topic.tag}</span><h3>{topic.title}</h3><p>{topic.detail}</p></div>
            </article>
          ))}
        </div>
        <RegisterCta label="Get Started with Algo Trading" />
      </section>

      <section className="practical-trading section-pad" aria-labelledby="practical-trading-title">
        <div className="program-heading">
          <div>
            <div className="section-kicker"><span>04</span><span className="section-icon" aria-hidden="true">⌁</span> / PRACTICAL TRADING · MARKET ANALYSIS</div>
            <h2 id="practical-trading-title">Explore Practical<br /><em>Trading Strategies.</em></h2>
          </div>
          <p>Learn how traders analyse market opportunities, evaluate potential outcomes and understand risk.</p>
        </div>
        <div className="trading-analysis-toolbar">
          <span>14 VISUAL EXAMPLES</span>
          <span>SCROLL OR SWIPE TO EXPLORE <b aria-hidden="true">→</b></span>
        </div>
        <div className="trading-analysis-gallery" role="region" aria-label="Practical trading and market analysis screenshots" tabIndex={0}>
          {practicalTradingExamples.map((example, index) => (
            <figure className="trading-analysis-card" key={example.src}>
              <div className="trading-analysis-card-top">
                <span>MARKET SNAPSHOT</span>
                <span>{String(index + 1).padStart(2, "0")} / {practicalTradingExamples.length}</span>
              </div>
              <div className="trading-analysis-image">
                <Image
                  src={example.src}
                  alt={example.alt}
                  width={example.width}
                  height={example.height}
                  sizes="(max-width: 650px) 80vw, (max-width: 900px) 45vw, 32vw"
                  loading="lazy"
                />
              </div>
              <figcaption>{example.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className="trading-analysis-note">These screenshots are illustrative examples only, not typical or guaranteed results. Trading involves risk, including the possible loss of capital.</p>
      </section>

      <section className="benefit-section section-pad" id="why-attend">
        <div className="program-heading">
          <div>
            <div className="section-kicker"><span>05</span><span className="section-icon" aria-hidden="true">✦</span> / WHY ATTEND?</div>
            <h2>Why should you<br /><em>join our free webinar?</em></h2>
          </div>
          <p>Get introduced to systematic, technology-driven approaches to market analysis.</p>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit, index) => (
            <article className="benefit-card" key={benefit}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{benefit}</p>
            </article>
          ))}
        </div>
        <RegisterCta label="Reserve My Free Spot" />
      </section>

      <section className="benefit-section audience-section section-pad" id="audience">
        <div className="program-heading">
          <div>
            <div className="section-kicker"><span>06</span><span className="section-icon" aria-hidden="true">◎</span> / WHO SHOULD ATTEND?</div>
            <h2>Is this webinar<br /><em>right for you?</em></h2>
          </div>
          <p>A learning session for anyone curious about algorithmic trading and financial markets.</p>
        </div>
        <div className="benefit-grid">
          {attendees.map((attendee) => (
            <article className="benefit-card audience-card" key={attendee.title}>
              <span className="audience-card-icon" aria-hidden="true">{attendee.icon}</span>
              <h3>{attendee.title}</h3>
            </article>
          ))}
        </div>
        <RegisterCta label="I Want to Attend" />
      </section>

      <section className="testimonials section-pad" aria-labelledby="testimonials-title">
        <div className="program-heading">
          <div>
            <div className="section-kicker"><span>07</span><span className="section-icon" aria-hidden="true">❝</span> / STUDENT TESTIMONIALS</div>
            <h2 id="testimonials-title">Hear from the<br /><em>community.</em></h2>
          </div>
          <p>Watch student testimonial videos.</p>
        </div>
        <div className="video-grid">
          {testimonialVideoIds.map((videoId, index) => (
            <div className="video-frame" key={`${videoId}-${index}`}>
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1`}
                title={`Student testimonial ${index + 1}`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ))}
        </div>
        <RegisterCta label="Start My Learning Journey" />
      </section>

      <section className="registration-section section-pad" id="registration">
        <div className="section-kicker"><span>08</span><span className="section-icon" aria-hidden="true">⚡</span> / FINAL REGISTRATION</div>
        <div className="registration-heading">
          <h2>Your Algo Trading learning journey<br /><em>starts here!</em></h2>
          <p>Join our FREE live webinar and discover the fundamentals of algorithmic trading.</p>
        </div>
        <div className="registration-layout">
          <div className="registration-details" aria-labelledby="webinar-details-title">
            <div className="registration-details-heading">
              <div>
                <span className="registration-details-kicker">SESSION SNAPSHOT</span>
                <h3 id="webinar-details-title">Webinar details</h3>
              </div>
              <span className="registration-details-icon" aria-hidden="true">⚡</span>
            </div>
            <div className="registration-detail-grid">
              <div className="registration-detail"><span>Date</span><strong>9 December 2026</strong></div>
              <div className="registration-detail"><span>Time</span><strong>8:00 PM</strong></div>
              <div className="registration-detail"><span>Mode</span><strong>Live online session</strong></div>
              <div className="registration-detail registration-detail-free"><span>Entry</span><strong>FREE</strong></div>
            </div>
            <p className="seat-note"><span aria-hidden="true">↗</span>Limited webinar seats — reserve your spot.</p>
            <div className="registration-details-visual">
              <Image
                src="https://coachraghavgupta.com/img/img/coachraghav.jpg"
                alt="Coach Raghav Gupta speaking at a live event"
                fill
                unoptimized
                sizes="(max-width: 650px) 90vw, 36vw"
              />
              <div className="registration-details-visual-caption">
                <span>LEARN WITH</span>
                <strong>Coach Raghav Gupta</strong>
              </div>
            </div>
          </div>
          <RegistrationForm />
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top" aria-label="VectoraTrade Trading Academy home">
          <Image
            className="brand-logo"
            src="/vectoratrade-banner.png"
            alt="VectoraTrade AI Trading Algorithm"
            width={1931}
            height={814}
            sizes="180px"
          />
        </a>
        <span className="footer-note">Learn with intention. Trade with understanding.</span>
        <div className="footer-right">
          <span>© 2026 VECTORATRADE TRADING ACADEMY</span>
          <a href="#disclaimer">DISCLAIMER</a>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
        <div className="footer-promo">
          <div className="footer-promo-copy">
            <strong>Your Algo Trading journey starts here.</strong>
            <p>Join our beginner-friendly live webinar — it’s free.</p>
          </div>
          <a className="button button-gold" href="#registration-form"><span className="footer-promo-label">Join the free webinar</span><span className="footer-promo-arrow" aria-hidden="true">→</span></a>
        </div>
        <div className="footer-policies">
          <section className="footer-policy" id="disclaimer" aria-labelledby="disclaimer-title">
            <h2 id="disclaimer-title">Disclaimer</h2>
            <p>
              VectoraTrade Trading Academy provides educational content about financial markets and algorithmic trading only.
              Nothing on this website or in the webinar is investment, financial, legal, or tax advice, or a recommendation
              or offer to buy or sell any financial instrument. Trading involves risk, including the possible loss of your
              capital. Examples and past performance do not guarantee future results. You are responsible for your own
              trading decisions; consider your circumstances and seek independent professional advice where appropriate.
            </p>
          </section>
        </div>
      </footer>
    </main>
  );
}
