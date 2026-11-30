import React from 'react';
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
  HeartHandshake
} from 'lucide-react';

const Categories = () => {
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
    <div className="categories-page">
      <div className="categories-header animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1>Explore by Category</h1>
        <p>Find exactly what you're looking for. Browse our curated categories to discover the best events matching your interests.</p>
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
    </div>
  );
};

export default Categories;