import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Music,
  PartyPopper,
  Cpu,
  Church,
  GraduationCap,
  Briefcase,
  Mic2,
  Palette,
  Trophy,
  BookOpen,
  Tent,
  Utensils,
  Sparkles,
  HeartHandshake,
  Snowflake,
  X
} from 'lucide-react';

import { isFestiveSeason } from '../components/SeasonPreloader';

const Categories = () => {
  const festive = isFestiveSeason();

  const [showSeasonToast, setShowSeasonToast] = useState(
    () => festive && !sessionStorage.getItem('tikora_season_toast_closed')
  );

  const ambientFlakes = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 6.5) % 88)}%`,
        size: 10 + (i % 3) * 4,
        duration: 8 + (i % 5) * 2.1,
        delay: -(i * 0.85),
      })),
    []
  );

  const handleCloseToast = () => {
    sessionStorage.setItem('tikora_season_toast_closed', 'true');
    setShowSeasonToast(false);
  };

  // Define our platform categories mapping exactly to the filters on the Events page
  const categoryList = [
    {
      id: 'music',
      name: 'Music & Concerts',
      description: 'Live bands, concerts, and artist tours near you.',
      icon: <Music size={32} />
    },
    {
      id: 'party',
      name: 'Party & Nightlife',
      description: 'Exclusive club events, raves, and social gatherings.',
      icon: <PartyPopper size={32} />
    },
    {
      id: 'tech',
      name: 'Tech & Innovation',
      description: 'Hackathons, developer meetups, and tech conferences.',
      icon: <Cpu size={32} />
    },
    {
      id: 'church',
      name: 'Church & Faith',
      description: 'Worship nights, crusades, fellowships, and faith gatherings.',
      icon: <Church size={32} />
    },
    {
      id: 'campus',
      name: 'Campus & Student Life',
      description: 'SUG events, departmental dinners, freshers’ nights, and campus shows.',
      icon: <GraduationCap size={32} />
    },
    {
      id: 'business',
      name: 'Business & Networking',
      description: 'Corporate summits, seminars, and startup pitch sessions.',
      icon: <Briefcase size={32} />
    },
    {
      id: 'comedy',
      name: 'Comedy & Entertainment',
      description: 'Stand-up comedy specials, improv, and open mic nights.',
      icon: <Mic2 size={32} />
    },
    {
      id: 'arts',
      name: 'Arts & Culture',
      description: 'Art exhibitions, theater plays, and cultural showcases.',
      icon: <Palette size={32} />
    },
    {
      id: 'sports',
      name: 'Sports & Fitness',
      description: 'Marathons, local tournaments, and fitness bootcamps.',
      icon: <Trophy size={32} />
    },
    {
      id: 'education',
      name: 'Education & Workshops',
      description: 'Skill workshops, masterclasses, and academic conferences.',
      icon: <BookOpen size={32} />
    },
    {
      id: 'festival',
      name: 'Festivals & Carnivals',
      description: 'Seasonal street carnivals, pop-ups, and community festivals.',
      icon: <Tent size={32} />
    },
    {
      id: 'food',
      name: 'Food & Drinks',
      description: 'Food festivals, tastings, brunches, and culinary pop-ups.',
      icon: <Utensils size={32} />
    },
    {
      id: 'fashion',
      name: 'Fashion & Beauty',
      description: 'Runway shows, pop-up shops, and beauty masterclasses.',
      icon: <Sparkles size={32} />
    },
    {
      id: 'charity',
      name: 'Charity & Community',
      description: 'Fundraisers, NGO drives, and community impact programs.',
      icon: <HeartHandshake size={32} />
    }
  ];

  return (
    <>
      {festive && (
        <style>{`
          .tk-categories-header-festive {
            position: relative;
            overflow: hidden;
          }

          .tk-cat-flake {
            position: absolute;
            top: -20px;
            color: #ff5a36;
            opacity: 0.2;
            pointer-events: none;
            user-select: none;
            animation: tkCatSnow linear infinite;
          }

          @keyframes tkCatSnow {
            0% {
              transform: translateY(-10px) translateX(0px) rotate(0deg);
            }
            50% {
              transform: translateY(140px) translateX(12px) rotate(180deg);
            }
            100% {
              transform: translateY(290px) translateX(-10px) rotate(360deg);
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

      <div className="categories-page">
        <div
          className={`categories-header animate-in fade-in slide-in-from-bottom-4 duration-500 ${
            festive ? 'tk-categories-header-festive' : ''
          }`}
        >
          {festive &&
            ambientFlakes.map((flake) => (
              <span
                key={flake.id}
                className="tk-cat-flake"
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
                  padding: '5px 12px',
                  borderRadius: '999px',
                  background: 'rgba(255, 90, 54, 0.12)',
                  border: '1px solid rgba(255, 90, 54, 0.28)',
                  color: '#ff5a36',
                  fontSize: '12px',
                  fontWeight: 700,
                  marginBottom: '12px',
                }}
              >
                <Sparkles size={13} /> Season’s Greetings • Festive Vibes
              </span>
            )}
            <h1>Explore by Category</h1>
            <p>
              Find exactly what you're looking for. Browse our curated categories to discover the best events matching your interests.
            </p>
          </div>
        </div>

        <div className="categories-grid">
          {categoryList.map((cat, index) => (
            <Link
              key={cat.id}
              to={`/events?category=${cat.id}`}
              className="category-card animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
            >
              <div className="category-icon-wrapper">
                {cat.icon}
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
            </Link>
          ))}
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

export default Categories;
