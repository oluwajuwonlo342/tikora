import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  Music,
  PartyPopper,
  BriefcaseBusiness,
  Palette,
  Trophy,
  GraduationCap,
  MapPin,
  CalendarDays,
  Tag,
  Sparkles,
  Snowflake,
  X,
} from "lucide-react";

import { getAllEvents } from "../../services/eventService";
import Preloader from "../../components/Preloader";
import { isFestiveSeason } from "../../components/SeasonPreloader";

const isEventPast = (event) => {
  const referenceDate = event?.endDate || event?.date;
  if (!referenceDate) return false;

  const parsed = new Date(referenceDate);
  if (Number.isNaN(parsed.getTime())) return false;

  return parsed.getTime() < Date.now();
};

const getEventTimestamp = (event) => {
  const parsed = new Date(event?.date || event?.endDate || "");
  return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
};

const sortEventsByDate = (list) =>
  [...list].sort((a, b) => {
    const aPast = isEventPast(a);
    const bPast = isEventPast(b);

    // Upcoming events always come before past events
    if (aPast !== bPast) {
      return aPast ? 1 : -1;
    }

    const aTime = getEventTimestamp(a);
    const bTime = getEventTimestamp(b);

    if (aTime === null && bTime === null) return 0;
    if (aTime === null) return 1;
    if (bTime === null) return -1;

    // Upcoming: soonest first. Past: most recently ended first.
    return aPast ? bTime - aTime : aTime - bTime;
  });

const categories = [
  { id: "music", name: "Music", icon: Music },
  { id: "party", name: "Parties", icon: PartyPopper },
  { id: "business", name: "Business", icon: BriefcaseBusiness },
  { id: "arts", name: "Arts", icon: Palette },
  { id: "sports", name: "Sports", icon: Trophy },
  { id: "education", name: "Education", icon: GraduationCap },
];

// Maps search keywords & aliases to your 14 exact platform category IDs
const CATEGORY_KEYWORDS = [
  { id: "music", label: "Music & Concerts", keywords: ["music", "concert", "concerts", "show", "live band"] },
  { id: "party", label: "Party & Nightlife", keywords: ["party", "parties", "nightlife", "club", "rave"] },
  { id: "tech", label: "Tech & Innovation", keywords: ["tech", "technology", "hackathon", "coding", "software", "startup", "ai", "innovation"] },
  { id: "church", label: "Church & Faith", keywords: ["church", "faith", "christian", "worship", "crusade", "gospel", "fellowship", "ministry"] },
  { id: "campus", label: "Campus & Student Life", keywords: ["campus", "student", "students", "sug", "school", "university", "polytechnic", "college", "freshers"] },
  { id: "business", label: "Business & Networking", keywords: ["business", "networking", "corporate", "summit", "conference", "seminar"] },
  { id: "comedy", label: "Comedy & Entertainment", keywords: ["comedy", "standup", "stand-up", "laugh", "comedian", "open mic"] },
  { id: "arts", label: "Arts & Culture", keywords: ["art", "arts", "culture", "cultural", "exhibition", "theater", "theatre"] },
  { id: "sports", label: "Sports & Fitness", keywords: ["sport", "sports", "fitness", "football", "marathon", "gym", "tournament"] },
  { id: "education", label: "Education & Workshops", keywords: ["education", "workshop", "workshops", "training", "masterclass", "class", "academic"] },
  { id: "festival", label: "Festival & Carnival", keywords: ["festival", "festivals", "carnival", "fest"] },
  { id: "food", label: "Food & Drinks", keywords: ["food", "drinks", "drink", "brunch", "tasting", "culinary", "eat"] },
  { id: "fashion", label: "Fashion & Beauty", keywords: ["fashion", "beauty", "runway", "style", "makeup"] },
  { id: "charity", label: "Charity & Community", keywords: ["charity", "ngo", "community", "fundraiser", "donation", "outreach"] },
];

const findMatchingCategory = (query) => {
  const q = query.toLowerCase().trim();
  if (!q) return null;
  return (
    CATEGORY_KEYWORDS.find(
      (cat) => cat.id === q || cat.keywords.some((kw) => kw === q)
    ) || null
  );
};

function Home() {
  const navigate = useNavigate();
  const searchWrapperRef = useRef(null);
  const festive = isFestiveSeason();

  // Show the homepage Preloader (Countdown / 2027 Fireworks / VIP Pass) once per session
  const [showPreloader, setShowPreloader] = useState(
    () => !sessionStorage.getItem("tikora_home_preloader_seen")
  );

  const [showSeasonToast, setShowSeasonToast] = useState(
    () => festive && !sessionStorage.getItem("tikora_home_toast_closed")
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [allEvents, setAllEvents] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = () => {
    sessionStorage.setItem("tikora_home_preloader_seen", "true");
    setShowPreloader(false);
  };

  // Subtle ambient snow particles for the hero section during festive season
  const ambientFlakes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${4 + ((i * 5.3) % 92)}%`,
        size: 10 + (i % 3) * 4,
        duration: 8 + (i % 5) * 2.2,
        delay: -(i * 0.9),
      })),
    []
  );

  useEffect(() => {
    const fetchTrendingEvents = async () => {
      try {
        const data = await getAllEvents();
        const eventsList = Array.isArray(data)
          ? data
          : data?.events || data?.data?.events || [];

        const publishedEvents = sortEventsByDate(
          eventsList.filter((event) => event && event.status !== "draft")
        );

        setAllEvents(publishedEvents);
        setEvents(publishedEvents.slice(0, 3));
      } catch (err) {
        console.error("Failed to load trending events:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingEvents();
  }, []);

  // Close live search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCloseToast = () => {
    sessionStorage.setItem("tikora_home_toast_closed", "true");
    setShowSeasonToast(false);
  };

  const trimmedQuery = searchQuery.trim();
  const lowerQuery = trimmedQuery.toLowerCase();

  // Live dropdown matches
  const matchedCategories = lowerQuery
    ? CATEGORY_KEYWORDS.filter(
        (cat) =>
          cat.label.toLowerCase().includes(lowerQuery) ||
          cat.keywords.some((kw) => kw.includes(lowerQuery))
      ).slice(0, 2)
    : [];

  const matchedEvents = lowerQuery
    ? allEvents
        .filter(
          (ev) =>
            ev.title?.toLowerCase().includes(lowerQuery) ||
            ev.venue?.toLowerCase().includes(lowerQuery) ||
            ev.location?.toLowerCase().includes(lowerQuery)
        )
        .slice(0, 4)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);

    if (!trimmedQuery) {
      navigate("/events");
      return;
    }

    // 1. If the search matches a category (e.g. "church", "tech", "party"), go to that category
    const categoryMatch = findMatchingCategory(trimmedQuery);
    if (categoryMatch) {
      navigate(`/events?category=${categoryMatch.id}`);
      return;
    }

    // 2. If there's an exact upcoming event title match, or only 1 upcoming event matches, go straight to it
    const titleMatches = allEvents.filter(
      (ev) => ev.title?.toLowerCase().includes(lowerQuery) && !isEventPast(ev)
    );
    const exactTitleMatch = titleMatches.find(
      (ev) => ev.title?.toLowerCase() === lowerQuery
    );

    if (exactTitleMatch) {
      navigate(`/events/${exactTitleMatch._id}`);
      return;
    }

    if (titleMatches.length === 1) {
      navigate(`/events/${titleMatches[0]._id}`);
      return;
    }

    // 3. Otherwise open the Events page filtered by the search text
    navigate(`/events?search=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <main>
      {/* HOMEPAGE PRELOADER (Separate from Dashboard SeasonPreloader) */}
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}

      <style>{`
        .event-card.event-card-past {
          opacity: 0.78;
          cursor: not-allowed;
        }

        .event-card.event-card-past .event-image img {
          filter: grayscale(40%);
        }

        .event-ended-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(17, 24, 39, 0.85);
          color: #f9fafb;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
          letter-spacing: 0.4px;
          text-transform: uppercase;
        }

        .event-ended-label {
          font-size: 12px;
          font-weight: 700;
          color: #6b7280;
          background: #e5e7eb;
          border: 1px solid #d1d5db;
          padding: 5px 12px;
          border-radius: 999px;
        }
      `}</style>

      {festive && (
        <style>{`
          .tk-hero-festive {
            position: relative;
            overflow: hidden;
            background-image: radial-gradient(
              circle at 50% 0%,
              rgba(255, 90, 54, 0.08) 0%,
              rgba(250, 204, 21, 0.05) 38%,
              transparent 72%
            );
          }

          .tk-hero-flake {
            position: absolute;
            top: -20px;
            color: #ff5a36;
            opacity: 0.22;
            pointer-events: none;
            user-select: none;
            animation: tkGentleSnow linear infinite;
          }

          @keyframes tkGentleSnow {
            0% {
              transform: translateY(-10px) translateX(0px) rotate(0deg);
            }
            50% {
              transform: translateY(210px) translateX(14px) rotate(180deg);
            }
            100% {
              transform: translateY(440px) translateX(-10px) rotate(360deg);
            }
          }

          .tk-festive-badge {
            background: linear-gradient(90deg, rgba(255, 90, 54, 0.12), rgba(250, 204, 21, 0.16)) !important;
            border: 1px solid rgba(255, 90, 54, 0.28) !important;
            color: #c2410c !important;
          }

          @keyframes tkToastSlideUp {
            0% {
              opacity: 0;
              transform: translateY(24px) scale(0.96);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .tk-season-toast {
            position: fixed;
            bottom: 22px;
            right: 22px;
            z-index: 900;
            display: flex;
            align-items: center;
            gap: 14px;
            max-width: min(390px, calc(100vw - 44px));
            padding: 14px 16px;
            border-radius: 18px;
            background: linear-gradient(135deg, #1b110f 0%, #140d0c 100%);
            border: 1.5px solid rgba(255, 90, 54, 0.55);
            box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35), 0 0 28px rgba(255, 90, 54, 0.2);
            color: #f9fafb;
            animation: tkToastSlideUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }

          .tk-season-toast-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            background: rgba(255, 90, 54, 0.16);
            border: 1px solid rgba(255, 90, 54, 0.45);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            color: #ff5a36;
          }

          .tk-season-toast-close {
            background: transparent;
            border: none;
            color: #fca5a5;
            cursor: pointer;
            padding: 4px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            flex-shrink: 0;
            transition: color 0.2s ease, background 0.2s ease;
          }

          .tk-season-toast-close:hover {
            color: #ffffff;
            background: rgba(255, 90, 54, 0.25);
          }
        `}</style>
      )}

      {/* HERO */}
      <section className={`hero ${festive ? "tk-hero-festive" : ""}`}>
        {festive &&
          ambientFlakes.map((flake) => (
            <span
              key={flake.id}
              className="tk-hero-flake"
              aria-hidden="true"
              style={{
                left: flake.left,
                fontSize: `${flake.size}px`,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
              }}
            >
              ❄
            </span>
          ))}

        <div className="container hero-content" style={{ position: "relative", zIndex: 2 }}>
          {festive ? (
            <div className="hero-badge tk-festive-badge">
              <Sparkles size={14} color="#ff5a36" />
              Season’s Greetings • Explore Holiday & Detty December Events
            </div>
          ) : (
            <div className="hero-badge">
              <span></span>
              Discover what's happening around you
            </div>
          )}

          <h1>
            Find your next
            <br />
            <span>unforgettable</span> event.
          </h1>

          <p>
            Discover concerts, parties, festivals, conferences,
            workshops and experiences happening around you.
          </p>

          <div
            ref={searchWrapperRef}
            style={{ position: "relative", width: "100%", maxWidth: "640px", margin: "0 auto" }}
          >
            <form className="search-box" onSubmit={handleSearchSubmit}>
              <Search size={22} />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowDropdown(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowDropdown(true);
                }}
                placeholder="Search event name or category (e.g. Church, Tech)..."
                aria-label="Search events or categories"
              />
              <button type="submit" className="btn btn-primary">
                Search
              </button>
            </form>

            {/* Instant Live Results Dropdown */}
            {showDropdown &&
              trimmedQuery.length > 0 &&
              (matchedCategories.length > 0 || matchedEvents.length > 0) && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: 0,
                    right: 0,
                    background: "#ffffff",
                    borderRadius: "16px",
                    boxShadow: "0 18px 45px rgba(0, 0, 0, 0.16)",
                    border: "1px solid #eee",
                    zIndex: 50,
                    overflow: "hidden",
                    textAlign: "left",
                  }}
                >
                  {/* Matching Categories */}
                  {matchedCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/events?category=${cat.id}`}
                      onClick={() => setShowDropdown(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 16px",
                        borderBottom: "1px solid #f3f4f6",
                        textDecoration: "none",
                        color: "#111",
                        background: "#fff8f6",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px" }}>
                        <Tag size={16} color="#ff5a36" />
                        <span>
                          Browse <strong>{cat.label}</strong> category
                        </span>
                      </span>
                      <ArrowRight size={16} color="#ff5a36" />
                    </Link>
                  ))}

                  {/* Matching Events */}
                  {matchedEvents.map((ev) => {
                    const past = isEventPast(ev);
                    const rowContent = (
                      <>
                        {ev.image ? (
                          <img
                            src={ev.image}
                            alt={ev.title}
                            style={{
                              width: "44px",
                              height: "44px",
                              borderRadius: "8px",
                              objectFit: "cover",
                              flexShrink: 0,
                              filter: past ? "grayscale(45%)" : "none",
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: "44px",
                              height: "44px",
                              borderRadius: "8px",
                              background: "#eee",
                              flexShrink: 0,
                            }}
                          />
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <strong
                            style={{
                              display: "block",
                              fontSize: "14px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              color: past ? "#6b7280" : "#111",
                            }}
                          >
                            {ev.title}
                          </strong>
                          <span style={{ fontSize: "12px", color: "#666", textTransform: "capitalize" }}>
                            {ev.category} • {ev.venue || ev.location}
                          </span>
                        </div>
                        {past ? (
                          <span className="event-ended-label" style={{ fontSize: "10px", padding: "3px 8px" }}>
                            Past
                          </span>
                        ) : (
                          <ArrowRight size={16} color="#999" />
                        )}
                      </>
                    );

                    return past ? (
                      <div
                        key={ev._id}
                        aria-disabled="true"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "11px 16px",
                          borderBottom: "1px solid #f3f4f6",
                          opacity: 0.72,
                          cursor: "not-allowed",
                        }}
                      >
                        {rowContent}
                      </div>
                    ) : (
                      <Link
                        key={ev._id}
                        to={`/events/${ev._id}`}
                        onClick={() => setShowDropdown(false)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          padding: "11px 16px",
                          borderBottom: "1px solid #f3f4f6",
                          textDecoration: "none",
                          color: "#111",
                        }}
                      >
                        {rowContent}
                      </Link>
                    );
                  })}
                </div>
              )}
          </div>

          <div className="hero-links">
            <span>Popular:</span>
            <Link to="/events?category=music">Music</Link>
            <Link to="/events?category=party">Parties</Link>
            <Link to="/events?category=tech">Tech</Link>
            <Link to="/events?category=church">Church</Link>
            <Link to="/events?category=campus">Campus</Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Explore categories</h2>
              <p className="section-subtitle">
                Find something that matches your vibe.
              </p>
            </div>

            <Link to="/categories" className="view-all">
              View all <ArrowRight size={17} />
            </Link>
          </div>

          <div className="categories-grid">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  to={`/events?category=${category.id}`}
                  className="category-card"
                  key={category.id}
                >
                  <div className="category-icon">
                    <Icon size={25} />
                  </div>
                  <span>{category.name}</span>
                  <ArrowRight className="category-arrow" size={18} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section events-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Trending events</h2>
              <p className="section-subtitle">
                Events people are talking about.
              </p>
            </div>

            <Link to="/events" className="view-all">
              Explore events <ArrowRight size={17} />
            </Link>
          </div>

          <div className="events-grid">
            {loading ? (
              <div style={{ padding: "2rem", color: "#666" }}>
                Loading events...
              </div>
            ) : events.length === 0 ? (
              <div style={{ padding: "2rem", color: "#666" }}>
                No upcoming events currently.
              </div>
            ) : (
              events.map((event) => {
                const startingPrice =
                  event.tickets?.length > 0
                    ? Math.min(...event.tickets.map((t) => t.price))
                    : 0;

                const formattedDate = new Date(event.date).toLocaleDateString(
                  "en-NG",
                  {
                    timeZone: "Africa/Lagos",
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  }
                );

                const past = isEventPast(event);

                const cardContent = (
                  <>
                    <div className="event-image">
                      {event.image ? (
                        <img src={event.image} alt={event.title} />
                      ) : (
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            backgroundColor: "#eee",
                          }}
                        />
                      )}
                      <span
                        className="event-category"
                        style={{ textTransform: "capitalize" }}
                      >
                        {event.category || "Event"}
                      </span>
                      {past && (
                        <span className="event-ended-badge">Past</span>
                      )}
                    </div>

                    <div className="event-content">
                      <h3>{event.title}</h3>

                      <div className="event-meta">
                        <CalendarDays size={16} />
                        {formattedDate}
                      </div>

                      <div className="event-meta">
                        <MapPin size={16} />
                        {event.location || event.venue}
                      </div>

                      <div className="event-bottom">
                        <strong style={{ color: past ? "#6b7280" : undefined }}>
                          {startingPrice === 0
                            ? "Free"
                            : `From ₦${startingPrice.toLocaleString()}`}
                        </strong>
                        {past ? (
                          <span className="event-ended-label">Event Ended</span>
                        ) : (
                          <span className="event-arrow">
                            <ArrowRight size={18} />
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                );

                return past ? (
                  <div
                    className="event-card event-card-past"
                    key={event._id}
                    aria-disabled="true"
                  >
                    {cardContent}
                  </div>
                ) : (
                  <Link
                    to={`/events/${event._id}`}
                    className="event-card"
                    key={event._id}
                  >
                    {cardContent}
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="creator-cta">
        <div className="container creator-inner">
          <div>
            <span className="cta-label">FOR EVENT ORGANIZERS</span>
            <h2>
              Have an event?
              <br />
              Fill the room.
            </h2>
            <p>
              Create your event, sell tickets and manage everything from one
              simple dashboard.
            </p>
            <Link to="/create-event" className="btn btn-primary">
              Create your event
              <ArrowRight size={18} />
            </Link>
            <br />
            <br />
            <br />
            <Link
              to="/terms"
              style={{ color: "#666", textDecoration: "none" }}
            >
              Terms & Conditions
            </Link>
            <br />
            <Link
              to="/privacy"
              style={{ color: "#666", textDecoration: "none" }}
            >
              Privacy Policy
            </Link>
            <br />
          </div>
        </div>
      </section>

      {/* BOTTOM-RIGHT SEASON'S GREETINGS TOAST CARD (Auto-vanishes after festive period) */}
      {festive && !showPreloader && showSeasonToast && (
        <aside className="tk-season-toast" role="status" aria-live="polite">
          <div className="tk-season-toast-icon" aria-hidden="true">
            <Snowflake size={22} />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <strong
              style={{
                display: "block",
                color: "#ff5a36",
                fontSize: "15px",
                fontWeight: 800,
                marginBottom: "3px",
              }}
            >
              Season’s Greetings!
            </strong>
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                lineHeight: 1.45,
                color: "#f3f4f6",
              }}
            >
              Warm festive wishes from Tikora — thank you for an incredible year.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCloseToast}
            className="tk-season-toast-close"
            aria-label="Close season's greetings message"
          >
            <X size={17} />
          </button>
        </aside>
      )}
    </main>
  );
}

export default Home;
