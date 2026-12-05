import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Ticket as TicketIcon,
  Loader,
  X,
  ZoomIn,
  Sparkles,
  Snowflake,
} from 'lucide-react';
import axios from 'axios';
import TicketPurchaseModal from '../../components/TicketPurchaseModal';
import { isFestiveSeason } from '../../components/SeasonPreloader';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const festive = isFestiveSeason();

  const [showSeasonToast, setShowSeasonToast] = useState(
    () => festive && !sessionStorage.getItem('tikora_season_toast_closed')
  );
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal and Selection State
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [preSelectedTicketId, setPreSelectedTicketId] = useState(null);
  const [showImageLightbox, setShowImageLightbox] = useState(false);

  const token = localStorage.getItem('token');

  const handleCloseToast = () => {
    sessionStorage.setItem('tikora_season_toast_closed', 'true');
    setShowSeasonToast(false);
  };

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const response = await axios.get(`${apiUrl}/events/${id}`);
        setEvent(response.data.event || response.data);
      } catch (err) {
        setError('Failed to load event details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEventDetails();
  }, [id]);

  // Close image popup on Escape key press
  useEffect(() => {
    if (!showImageLightbox) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowImageLightbox(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showImageLightbox]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '100px' }}>
        <Loader size={40} className="animate-spin" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div style={{ textAlign: 'center', padding: '100px', color: 'red' }}>
        {error || 'Event not found'}
      </div>
    );
  }

  const handleTierClick = (ticketId) => {
    setPreSelectedTicketId(ticketId);
    setShowPurchaseModal(true);
  };

  const handleBuyClick = () => {
    setPreSelectedTicketId(null);
    setShowPurchaseModal(true);
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleString('en-NG', {
      timeZone: 'UTC',
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <>
      {festive && (
        <style>{`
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

      <div className="container event-details-container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px',
          }}
        >
          <Link
            to={token ? '/dashboard' : '/events'}
            className="back-link"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              color: '#555',
              fontWeight: '600',
            }}
          >
            <ArrowLeft size={18} />
            {token ? 'Back to Dashboard' : 'Back to Events'}
          </Link>

          {festive && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '5px 12px',
                borderRadius: '999px',
                background: 'rgba(255, 90, 54, 0.1)',
                border: '1px solid rgba(255, 90, 54, 0.28)',
                color: '#ff5a36',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              <Sparkles size={13} /> Season’s Greetings • Festive Experience
            </span>
          )}
        </div>

        {/* Full-Width, Natural-Height Flier Container (Click to Expand) */}
        <div
          className="event-banner"
          onClick={() => event.image && setShowImageLightbox(true)}
          role={event.image ? 'button' : undefined}
          tabIndex={event.image ? 0 : undefined}
          onKeyDown={(e) =>
            event.image && (e.key === 'Enter' || e.key === ' ') && setShowImageLightbox(true)
          }
          style={{
            position: 'relative',
            width: '100%',
            height: 'auto',
            backgroundColor: 'transparent',
            borderRadius: '16px',
            overflow: 'hidden',
            marginBottom: '40px',
            cursor: event.image ? 'zoom-in' : 'default',
          }}
        >
          {event.image ? (
            <>
              <img
                src={event.image}
                alt={event.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '16px',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  right: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(17, 17, 17, 0.72)',
                  color: '#fff',
                  padding: '7px 12px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: 600,
                  backdropFilter: 'blur(6px)',
                }}
              >
                <ZoomIn size={14} /> View Full Flier
              </span>
            </>
          ) : (
            <div
              style={{
                padding: '100px 20px',
                textAlign: 'center',
                background: '#f3f4f6',
                color: '#6b7280',
                fontWeight: 'bold',
              }}
            >
              No Image Available
            </div>
          )}
        </div>

        {/* Full-Image Lightbox Popup */}
        {showImageLightbox && event.image && (
          <div
            onClick={() => setShowImageLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Full event flier preview"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(0, 0, 0, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              cursor: 'zoom-out',
            }}
          >
            <button
              type="button"
              onClick={() => setShowImageLightbox(false)}
              aria-label="Close full image"
              style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                background: 'rgba(20, 20, 20, 0.85)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                zIndex: 10000,
              }}
            >
              <X size={22} />
            </button>

            <img
              src={event.image}
              alt={event.title}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '95vw',
                maxHeight: '92vh',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '12px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.65)',
                cursor: 'default',
              }}
            />
          </div>
        )}

        <div
          className="event-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
          }}
        >
          <div className="event-main">
            <span
              className="event-badge"
              style={{
                textTransform: 'capitalize',
                background: '#eee',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                color: '#555',
              }}
            >
              {event.category || 'Event'}
            </span>
            <h1 className="event-title" style={{ fontSize: '36px', color: '#111', margin: '15px 0' }}>
              {event.title}
            </h1>
            <p
              className="event-desc"
              style={{ color: '#555', lineHeight: '1.6', fontSize: '16px', marginBottom: '30px' }}
            >
              {event.description}
            </p>

            <div
              className="event-meta-section"
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <div className="meta-row" style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div
                  className="meta-icon"
                  style={{
                    background: '#fff0eb',
                    padding: '12px',
                    borderRadius: '12px',
                    color: '#ff5a36',
                  }}
                >
                  <Calendar size={24} />
                </div>
                <div className="meta-info">
                  <h4 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#111' }}>Date & Time</h4>
                  <p style={{ margin: 0, color: '#555', fontSize: '15px' }}>
                    Start: {formatDateTime(event.date)}
                  </p>
                  {event.endDate && (
                    <p style={{ margin: '4px 0 0 0', color: '#555', fontSize: '15px' }}>
                      End: {formatDateTime(event.endDate)}
                    </p>
                  )}
                </div>
              </div>

              <div className="meta-row" style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                <div
                  className="meta-icon"
                  style={{
                    background: '#fff0eb',
                    padding: '12px',
                    borderRadius: '12px',
                    color: '#ff5a36',
                  }}
                >
                  <MapPin size={24} />
                </div>
                <div className="meta-info">
                  <h4 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#111' }}>Location</h4>
                  <p style={{ margin: 0, color: '#555', fontSize: '15px', fontWeight: '500' }}>
                    {event.venue}
                  </p>
                  <p style={{ color: '#777', fontSize: '14px', margin: '4px 0 0 0' }}>
                    {event.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div
              className="ticket-sidebar"
              style={{
                background: '#f8f9fa',
                padding: '30px',
                borderRadius: '16px',
                border: festive
                  ? '1.5px solid rgba(255, 90, 54, 0.35)'
                  : '1px solid #eee',
              }}
            >
              <h3
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '20px',
                  margin: '0 0 20px 0',
                }}
              >
                <TicketIcon size={24} color="#ff5a36" /> Ticket Tiers
              </h3>

              <div
                className="tier-list"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '15px',
                  marginBottom: '25px',
                }}
              >
                {event.tickets?.map((tier) => {
                  const available = tier.quantity - tier.sold;
                  const isAvailable = available > 0;

                  return (
                    <div
                      key={tier._id || tier.name}
                      className="tier-card"
                      onClick={() => isAvailable && handleTierClick(tier._id)}
                      style={{
                        cursor: isAvailable ? 'pointer' : 'not-allowed',
                        opacity: isAvailable ? 1 : 0.6,
                        border: '2px solid #e5e7eb',
                        background: 'white',
                        padding: '15px',
                        borderRadius: '12px',
                        transition: 'border-color 0.2s ease, transform 0.1s ease',
                      }}
                      onMouseEnter={(e) =>
                        isAvailable && (e.currentTarget.style.borderColor = '#ff5a36')
                      }
                      onMouseLeave={(e) =>
                        isAvailable && (e.currentTarget.style.borderColor = '#e5e7eb')
                      }
                    >
                      <div
                        className="tier-header"
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <strong style={{ fontSize: '16px', color: '#111' }}>{tier.name}</strong>
                        <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#ff5a36' }}>
                          {tier.price === 0 ? 'FREE' : `₦${tier.price?.toLocaleString()}`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={handleBuyClick}
                className="btn btn-primary buy-btn"
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  background: '#ff5a36',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Get Tickets Now
              </button>
            </div>
          </div>
        </div>

        {showPurchaseModal && (
          <TicketPurchaseModal
            event={event}
            onClose={() => setShowPurchaseModal(false)}
            initialTicketId={preSelectedTicketId}
          />
        )}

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

export default EventDetails;
