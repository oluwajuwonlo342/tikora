import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import {
  Calendar,
  MapPin,
  Loader,
  Search,
  Filter,
  Sparkles,
  Snowflake,
  X
} from 'lucide-react';

import { getAllEvents } from '../services/eventService';
import { isFestiveSeason } from '../components/SeasonPreloader';

const isEventPast = (event) => {
  const referenceDate = event?.endDate || event?.date;
  if (!referenceDate) return false;

  const parsed = new Date(referenceDate);
  if (Number.isNaN(parsed.getTime())) return false;

  return parsed.getTime() < Date.now();
};

const getEventTimestamp = (event) => {
  const parsed = new Date(event?.date || event?.endDate || '');
  return Number.isNaN(parsed.getTime()) ? null : parsed.getTime();
};

const Events = () => {
  const festive = isFestiveSeason();

  const [showSeasonToast, setShowSeasonToast] = useState(
    () => festive && !sessionStorage.getItem('tikora_season_toast_closed')
  );

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = (
    searchParams.get('category') || 'all'
  ).toLowerCase();

  const ambientFlakes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${5 + ((i * 5.8) % 90)}%`,
        size: 10 + (i % 3) * 4,
        duration: 8 + (i % 5) * 2.2,
        delay: -(i * 0.9),
      })),
    []
  );

  const handleCloseToast = () => {
    sessionStorage.setItem('tikora_season_toast_closed', 'true');
    setShowSeasonToast(false);
  };

  useEffect(() => {
    let isMounted = true;

    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getAllEvents();

        const eventsList = Array.isArray(data)
          ? data
          : Array.isArray(data?.events)
            ? data.events
            : Array.isArray(data?.data?.events)
              ? data.data.events
              : null;

        if (!eventsList) {
          throw new Error(
            'The server returned an unexpected events response.'
          );
        }

        let filtered = eventsList.filter(
          (event) => event && event.status !== 'draft'
        );

        if (selectedCategory !== 'all') {
          filtered = filtered.filter(
            (event) =>
              event.category?.toLowerCase() === selectedCategory
          );
        }

        if (isMounted) {
          setEvents(filtered);
        }

      } catch (err) {
        console.error('Failed to load events:', err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
            err.message ||
            'Failed to load events. Please check your connection.'
          );
        }

      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchEvents();

    return () => {
      isMounted = false;
    };

  }, [selectedCategory]);

  const handleCategoryChange = (category) => {
    const updatedParams = new URLSearchParams(searchParams);

    if (category === 'all') {
      updatedParams.delete('category');
    } else {
      updatedParams.set('category', category);
    }

    setSearchParams(updatedParams);
  };

  const displayedEvents = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();

    const filtered = events.filter((event) => {
      if (!query) return true;
      return (
        event.title?.toLowerCase().includes(query) ||
        event.location?.toLowerCase().includes(query) ||
        event.venue?.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      const aPast = isEventPast(a);
      const bPast = isEventPast(b);

      // Upcoming events always come before past events
      if (aPast !== bPast) {
        return aPast ? 1 : -1;
      }

      const aTime = getEventTimestamp(a);
      const bTime = getEventTimestamp(b);

      // Place events without a valid date after dated events in their group
      if (aTime === null && bTime === null) return 0;
      if (aTime === null) return 1;
      if (bTime === null) return -1;

      // Upcoming: soonest first. Past: most recently ended first.
      return aPast ? bTime - aTime : aTime - bTime;
    });
  }, [events, searchTerm]);

  const categories = [
    'all',
    'music',
    'party',
    'tech',
    'church',
    'campus',
    'business',
    'comedy',
    'arts',
    'sports',
    'education',
    'festival',
    'food',
    'fashion',
    'charity',
  ];

  const formatEventDate = (dateValue) => {
    if (!dateValue) return 'Date to be announced';

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return 'Date to be announced';
    }

    return date.toLocaleDateString('en-NG', {
      timeZone: 'Africa/Lagos',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatPrice = (tickets) => {
    if (!Array.isArray(tickets) || tickets.length === 0) {
      return null;
    }

    const prices = tickets
      .map((ticket) => Number(ticket.price))
      .filter((price) => Number.isFinite(price) && price >= 0);

    return prices.length ? Math.min(...prices) : null;
  };

  return (
    <>
      <Helmet>
        <title>Upcoming Events in Nigeria | Tikora</title>

        <meta
          name="description"
          content="Discover upcoming concerts, parties, festivals, comedy shows and exciting events across Nigeria. Find events and book your tickets securely on Tikora."
        />

        <meta
          name="keywords"
          content="Tikora, events in Nigeria, buy event tickets, concerts in Nigeria, upcoming events, online ticket booking"
        />

        <meta
          name="robots"
          content="index, follow"
        />

        <link
          rel="canonical"
          href="https://tikora.onrender.com/events"
        />

        <meta
          property="og:title"
          content="Upcoming Events in Nigeria | Tikora"
        />

        <meta
          property="og:description"
          content="Discover exciting events, concerts, parties and festivals. Book your tickets on Tikora."
        />

        <meta
          property="og:url"
          content="https://tikora.onrender.com/events"
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:site_name"
          content="Tikora"
        />

        <meta
          name="twitter:card"
          content="summary_large_image"
        />

        <meta
          name="twitter:title"
          content="Upcoming Events in Nigeria | Tikora"
        />

        <meta
          name="twitter:description"
          content="Discover and book tickets for amazing events across Nigeria on Tikora."
        />
      </Helmet>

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

        .btn-event-ended {
          background: #e5e7eb !important;
          color: #6b7280 !important;
          border: 1px solid #d1d5db !important;
          cursor: not-allowed !important;
          pointer-events: none;
          box-shadow: none !important;
        }
      `}</style>

      {festive && (
        <style>{`
          .tk-discover-banner-festive {
            position: relative;
            overflow: hidden;
          }

          .tk-discover-flake {
            position: absolute;
            top: -20px;
            color: #ff5a36;
            opacity: 0.22;
            pointer-events: none;
            user-select: none;
            animation: tkDiscoverSnow linear infinite;
          }

          @keyframes tkDiscoverSnow {
            0% {
              transform: translateY(-10px) translateX(0px) rotate(0deg);
            }
            50% {
              transform: translateY(160px) translateX(14px) rotate(180deg);
            }
            100% {
              transform: translateY(330px) translateX(-10px) rotate(360deg);
            }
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

      <div className="discover-page">

        {/* Discover Banner */}
        <div
          className={`discover-banner ${
            festive ? 'tk-discover-banner-festive' : ''
          }`}
        >
          {festive &&
            ambientFlakes.map((flake) => (
              <span
                key={flake.id}
                className="tk-discover-flake"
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

          <div style={{ position: 'relative', zIndex: 2 }}>
            {festive && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 13px',
                  borderRadius: '999px',
                  background: 'rgba(255, 90, 54, 0.14)',
                  border: '1px solid rgba(255, 90, 54, 0.35)',
                  color: '#ff5a36',
                  fontSize: '12px',
                  fontWeight: 700,
                  marginBottom: '12px',
                }}
              >
                <Sparkles size={13} /> Season’s Greetings • Holiday & Detty December Lineup
              </span>
            )}

            <h1>Explore Amazing Events</h1>

            <p>
              Discover and book tickets for concerts, parties,
              workshops, and unmissable experiences around you.
            </p>

            <div className="discover-search-wrapper">
              <Search size={22} />

              <input
                type="text"
                placeholder="Search by event title, venue, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search events"
              />
            </div>
          </div>
        </div>

        <div className="container">

          {/* Category Filters */}
          <div className="category-filters">
            <Filter size={18} className="filter-icon" />

            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`filter-pill ${
                  selectedCategory === cat ? 'active' : ''
                }`}
                style={{ textTransform: 'capitalize' }}
                aria-pressed={selectedCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Loading State */}
          {loading ? (
            <div
              style={{
                textAlign: 'center',
                padding: '100px 0',
                color: 'var(--primary)',
              }}
            >
              <Loader
                className="animate-spin"
                size={45}
                style={{ margin: '0 auto 15px' }}
              />

              <p style={{ color: '#777', fontWeight: '600' }}>
                Finding events...
              </p>
            </div>

          ) : error ? (

            /* Error State */
            <div className="discover-empty">
              <p style={{ color: '#d33', fontWeight: 'bold' }}>
                {error}
              </p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>

          ) : displayedEvents.length === 0 ? (

            /* Empty State */
            <div className="discover-empty">
              <Calendar
                size={50}
                color="#ddd"
                style={{ margin: '0 auto' }}
              />

              <h3>No events found</h3>

              <p>
                Try adjusting your search query or category filter.
              </p>
            </div>

          ) : (

            /* Events Grid */
            <div className="events-grid">

              {displayedEvents.map((event) => {
                const startingPrice = formatPrice(event.tickets);
                const past = isEventPast(event);

                const cardContent = (
                  <>
                    <div className="event-image">

                      {event.image ? (
                        <img
                          src={event.image}
                          alt={event.title || 'Event'}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            background: '#eee',
                            display: 'grid',
                            placeItems: 'center',
                            color: '#999',
                          }}
                        >
                          No Image
                        </div>
                      )}

                      <span
                        className="event-category"
                        style={{ textTransform: 'capitalize' }}
                      >
                        {event.category || 'Event'}
                      </span>

                      {past && (
                        <span className="event-ended-badge">
                          Past
                        </span>
                      )}
                    </div>

                    <div className="event-content">

                      <h3>{event.title || 'Untitled Event'}</h3>

                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          marginBottom: '15px',
                        }}
                      >

                        <div className="event-meta">
                          <Calendar
                            size={16}
                            style={{ color: past ? '#9ca3af' : 'var(--primary)' }}
                          />

                          <span>
                            {formatEventDate(event.date)}
                          </span>
                        </div>

                        <div className="event-meta">
                          <MapPin
                            size={16}
                            style={{ color: past ? '#9ca3af' : 'var(--primary)' }}
                          />

                          <span
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {[event.venue, event.location]
                              .filter(Boolean)
                              .join(', ') ||
                              'Location to be announced'}
                          </span>
                        </div>

                      </div>

                      <div className="event-bottom">

                        <div>
                          <span
                            style={{
                              fontSize: '10px',
                              color: '#999',
                              fontWeight: '800',
                              textTransform: 'uppercase',
                              letterSpacing: '1px',
                              display: 'block',
                            }}
                          >
                            Ticket Price
                          </span>

                          <strong
                            style={{
                              fontSize: '18px',
                              color: past ? '#6b7280' : '#111',
                            }}
                          >
                            {startingPrice === null
                              ? 'Price unavailable'
                              : `₦${startingPrice.toLocaleString('en-NG')}`}
                          </strong>
                        </div>

                        {past ? (
                          <span
                            className="btn btn-event-ended"
                            style={{
                              padding: '8px 14px',
                              fontSize: '12px',
                            }}
                            aria-disabled="true"
                          >
                            Event Ended
                          </span>
                        ) : (
                          <span
                            className="btn btn-primary"
                            style={{
                              padding: '8px 16px',
                              fontSize: '12px',
                            }}
                          >
                            Get Tickets
                          </span>
                        )}

                      </div>
                    </div>
                  </>
                );

                return past ? (
                  <div
                    key={event._id}
                    className="event-card event-card-past"
                    aria-disabled="true"
                  >
                    {cardContent}
                  </div>
                ) : (
                  <Link
                    key={event._id}
                    to={`/events/${event._id}`}
                    className="event-card"
                  >
                    {cardContent}
                  </Link>
                );
              })}

            </div>
          )}

        </div>

        {/* BOTTOM-RIGHT SEASON'S GREETINGS TOAST CARD (Auto-vanishes after festive period) */}
        {festive && showSeasonToast && (
          <aside className="tk-season-toast" role="status" aria-live="polite">
            <div className="tk-season-toast-icon" aria-hidden="true">
              <Snowflake size={22} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <strong
                style={{
                  display: 'block',
                  color: '#ff5a36',
                  fontSize: '15px',
                  fontWeight: 800,
                  marginBottom: '3px',
                }}
              >
                Season’s Greetings!
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  lineHeight: 1.45,
                  color: '#f3f4f6',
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

      </div>
    </>
  );
};

export default Events;
