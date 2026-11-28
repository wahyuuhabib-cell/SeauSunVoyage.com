import React, { useState, useEffect } from 'react';
import {
  Compass,
  Ship,
  Leaf,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  Sun,
  Sunset,
  Sunrise,
  Anchor,
  Camera,
  Utensils,
  Waves,
  Flame,
  Star,
  ShoppingBag,
  Home,
  CheckCircle2,
  ShieldCheck,
  Heart,
  Users,
  Phone,
  Mail,
  Instagram,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  X,
  Menu,
  ArrowUpRight,
  Plus,
  Minus,
  MessageCircle,
  Eye,
  Award,
  Binoculars,
  BedDouble
} from 'lucide-react';

// ============================================================================
// CUSTOM SEA U SUN VOYAGE LOGO COMPONENT (FAITHFUL SVG ILLUSTRATION)
// ============================================================================

const SeaUSunLogoSvg = ({ className = 'h-16 w-auto' }) => (
  <svg
    viewBox="0 0 360 310"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Sea U Sun Voyage Logo"
  >
    <defs>
      {/* Curved Paths for "Voyage" and "FIND YOUR SEA, FEEL YOUR SUN" */}
      <path id="voyageArc" d="M 48,236 Q 180,278 312,236" />
      <path id="taglineArc" d="M 55,268 Q 180,308 305,268" />
    </defs>

    {/* ====================================================================
        LEFT 'S' — OCEAN WAVE CREST + TEAL-GREEN ORGANIC BODY + "SEA"
    ==================================================================== */}
    <g>
      {/* Base Organic Teal-Green Left 'S' Body */}
      <path
        d="M 108 62
           C 72 62, 48 88, 52 120
           C 56 146, 86 156, 88 166
           C 88 172, 74 166, 60 160
           C 40 152, 32 174, 42 194
           C 56 220, 94 232, 126 226
           C 162 218, 178 186, 170 156
           C 162 128, 128 118, 114 106
           C 102 96, 112 82, 128 86
           C 142 90, 148 104, 142 114
           C 156 116, 174 104, 174 86
           C 174 68, 142 62, 108 62 Z"
        fill="#2B8778"
        stroke="#1C5B51"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Turquoise Mid-Wave Layer */}
      <path
        d="M 52 120
           C 50 98, 68 74, 106 68
           C 138 64, 166 74, 173 92
           C 176 104, 164 118, 148 116
           C 136 114, 134 98, 144 92
           C 134 84, 112 84, 104 98
           C 98 110, 118 122, 142 132
           C 122 138, 96 130, 82 118
           C 70 128, 68 144, 80 156
           C 62 150, 54 136, 52 120 Z"
        fill="#38B6C8"
        stroke="#1B5E7A"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Deep Sky-Blue Curling Upper Wave */}
      <path
        d="M 52 114
           C 52 82, 82 58, 122 60
           C 146 61, 164 70, 172 82
           C 162 76, 148 76, 138 82
           C 124 72, 102 74, 92 88
           C 84 100, 104 114, 134 120
           C 154 124, 174 114, 176 96
           C 182 112, 170 132, 144 134
           C 118 136, 94 122, 82 108
           C 68 114, 62 126, 62 138
           C 54 130, 52 122, 52 114 Z"
        fill="#2997D8"
        stroke="#18537A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Subtle Wave Flow Lines */}
      <path
        d="M 74 82 C 92 68, 118 66, 136 72"
        stroke="#18537A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 102 104 C 120 114, 144 118, 162 110"
        stroke="#18537A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* White Seafoam Crests & Droplets */}
      <path
        d="M 86 84 C 94 74, 108 72, 118 76 C 126 70, 140 70, 148 77 C 154 74, 162 76, 165 82 C 156 84, 148 82, 142 86 C 132 82, 120 84, 112 88 C 102 84, 92 86, 86 84 Z"
        fill="#FFFFFF"
        stroke="#18537A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M 72 104 C 78 96, 90 96, 96 104 C 102 102, 108 106, 106 112 C 98 116, 88 114, 82 110 C 76 112, 70 108, 72 104 Z"
        fill="#FFFFFF"
        stroke="#18537A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M 154 90 C 160 86, 168 88, 170 94 C 164 96, 158 94, 154 90 Z"
        fill="#FFFFFF"
        stroke="#18537A"
        strokeWidth="1.4"
      />
      {/* Seafoam Droplets */}
      <circle cx="168" cy="72" r="2.6" fill="#FFFFFF" stroke="#18537A" strokeWidth="1.4" />
      <circle cx="176" cy="80" r="2.2" fill="#FFFFFF" stroke="#18537A" strokeWidth="1.4" />
      <circle cx="173" cy="65" r="1.8" fill="#FFFFFF" stroke="#18537A" strokeWidth="1.2" />
      <circle cx="106" cy="119" r="2" fill="#FFFFFF" stroke="#18537A" strokeWidth="1.2" />

      {/* Hand-Lettered Gold-Tan "SEA" inside lower-left curve */}
      <g
        transform="translate(54, 166) rotate(-10)"
        stroke="#C69B56"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* S */}
        <path d="M 13 4 C 7 2, 2 6, 4 11 C 6 15, 14 16, 13 22 C 12 27, 5 28, 2 25" />
        {/* E */}
        <path d="M 28 4 L 20 4 L 20 26 L 29 26 M 20 15 L 27 15" />
        {/* A */}
        <path d="M 35 26 L 41 4 L 47 26 M 37 18 L 45 18" />
      </g>
    </g>

    {/* ====================================================================
        CENTER ORGANIC GOLD-TAN 'U'
    ==================================================================== */}
    <path
      d="M 168 124
         C 167 136, 169 152, 180 152
         C 191 152, 193 136, 192 124
         C 188 124, 186 126, 185 134
         C 184 140, 182 142, 180 142
         C 178 142, 176 140, 175 134
         C 174 126, 172 124, 168 124 Z"
      fill="#C69B56"
      stroke="#C69B56"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />

    {/* ====================================================================
        RIGHT 'S' — GOLDEN SUN + RADIATING RAYS + TEAL-GREEN BODY + "SUN"
    ==================================================================== */}
    <g>
      {/* Radiating Hand-Drawn Golden Sun Rays */}
      <g stroke="#B8893D" strokeWidth="2.2" strokeLinecap="round">
        <path d="M 244 82 C 244 70, 243 60, 244 50" />
        <path d="M 228 86 C 222 76, 216 68, 210 58" />
        <path d="M 216 96 C 206 90, 196 84, 188 78" />
        <path d="M 210 110 C 198 110, 188 109, 178 110" />
        <path d="M 214 124 C 204 128, 196 134, 188 140" />
        <path d="M 226 134 C 222 142, 218 148, 214 154" />
        <path d="M 260 86 C 266 76, 272 68, 278 58" />
        <path d="M 272 96 C 282 90, 290 84, 298 78" />
        <path d="M 276 110 C 288 111, 298 110, 308 108" />
      </g>

      {/* Golden-Yellow Sun Disc Rising Behind Upper Dip */}
      <circle
        cx="244"
        cy="112"
        r="24"
        fill="#EEAC26"
        stroke="#B8893D"
        strokeWidth="2.2"
      />

      {/* Base Organic Teal-Green Right 'S' Body */}
      <path
        d="M 272 114
           C 266 122, 260 124, 254 118
           C 246 110, 234 114, 232 126
           C 216 134, 192 146, 190 172
           C 188 202, 212 226, 250 226
           C 286 226, 316 206, 322 180
           C 326 160, 308 148, 292 156
           C 280 162, 268 168, 266 160
           C 264 152, 288 144, 302 128
           C 308 120, 310 110, 308 104
           C 296 110, 282 110, 272 114 Z"
        fill="#2B8778"
        stroke="#1C5B51"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Warm Golden Rim Highlight along Upper Dip */}
      <path
        d="M 232 126 C 236 114, 246 110, 254 118 C 260 124, 266 122, 272 114 C 282 110, 296 110, 308 104"
        stroke="#EEAC26"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Hand-Lettered Gold-Tan "SUN" inside lower-right curve */}
      <g
        transform="translate(264, 166) rotate(12)"
        stroke="#C69B56"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* S */}
        <path d="M 12 4 C 6 2, 2 6, 4 11 C 6 15, 13 16, 12 22 C 11 27, 4 28, 2 25" />
        {/* U */}
        <path d="M 19 5 L 19 19 C 19 25, 28 25, 28 19 L 28 5" />
        {/* N */}
        <path d="M 35 25 L 35 5 L 45 25 L 45 5" />
      </g>
    </g>

    {/* ====================================================================
        CURVED "Voyage" & TAGLINE "FIND YOUR SEA, FEEL YOUR SUN"
    ==================================================================== */}
    <text
      fill="#C69B56"
      fontFamily="'Montserrat', sans-serif"
      fontWeight="800"
      fontSize="34"
      letterSpacing="9"
    >
      <textPath href="#voyageArc" startOffset="50%" textAnchor="middle">
        Voyage
      </textPath>
    </text>

    <text
      fill="#C69B56"
      fontFamily="'Montserrat', sans-serif"
      fontWeight="700"
      fontSize="12.5"
      letterSpacing="2.2"
    >
      <textPath href="#taglineArc" startOffset="50%" textAnchor="middle">
        FIND YOUR SEA, FEEL YOUR SUN
      </textPath>
    </text>
  </svg>
);

const BrandLogo = ({ light = false, footer = false }) => {
  if (footer) {
    return (
      <a
        href="#home"
        className="group inline-flex flex-col items-center focus:outline-none md:items-start"
        aria-label="Sea U Sun Voyage Home"
      >
        <div className="rounded-3xl bg-[#FAF8F5] px-5 py-3 shadow-lg ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-[1.03]">
          <SeaUSunLogoSvg className="h-24 w-auto sm:h-28" />
        </div>
      </a>
    );
  }

  return (
    <a
      href="#home"
      className="group inline-flex items-center focus:outline-none"
      aria-label="Sea U Sun Voyage Home"
    >
      <div
        className={`flex items-center justify-center rounded-2xl px-3 py-1.5 transition-all duration-300 group-hover:scale-[1.03] ${
          light
            ? 'bg-[#FAF8F5]/95 shadow-lg shadow-black/25 ring-1 ring-white/40 backdrop-blur-md'
            : 'bg-[#FAF8F5] shadow-sm ring-1 ring-slate-200/80'
        }`}
      >
        <SeaUSunLogoSvg className="h-12 w-auto sm:h-14" />
      </div>
    </a>
  );
};

// ============================================================================
// EXCLUSIVE PACKAGE DATA (SINGLE SIGNATURE PRODUCT)
// ============================================================================

const PACKAGE_INFO = {
  name: 'THE ULTIMATE KARIMUNJAWA ESCAPE',
  duration: '4 Days 3 Nights',
  destination: 'Karimunjawa, Central Java',
  accommodation: 'Halo Sustainable Resort',
  experience:
    'Island Hopping, Snorkeling, Mangrove Exploration, Sunset, Sunrise, Bonfire & Stargazing',
  exclusiveSouvenir:
    'Exclusive Sea U Sun Voyage Souvenir Kit (Mesh Beach Tote, Insulated Tumbler, Waterproof Phone Pouch, Sunglasses, Wooden Keychain & Local Keepsake Box)',
  pricePerPerson: 4550000,
  formattedPrice: 'IDR 4,550,000',
  formattedPriceShort: 'Rp4.550.000',
  whatsappAdminNumber: '6287840930784',
  whatsappDisplayNumber: '0878-4093-0784'
};

// ============================================================================
// FEATURED DESTINATIONS DATA (8 CURATED KARIMUNJAWA LOCATIONS)
// ============================================================================

const DESTINATIONS = [
  {
    id: 'batu-topeng',
    name: 'Batu Topeng',
    tag: 'Sunset Coast',
    description:
      'Dramatic dark volcanic coastal boulders framing tranquil turquoise shallows and golden sunset reflections.',
    image:
      'https://www.joglowisata.com/wp-content/uploads/2023/10/pantai-batu-topeng.jpg'
  },
  {
    id: 'tanjung-gelam',
    name: 'Tanjung Gelam',
    tag: 'Iconic Beach',
    description:
      'Famous for its signature leaning coconut palm trees, powdery white sand shoreline, and uninterrupted horizon sunset views.',
    image:
      'https://www.joglowisata.com/wp-content/uploads/2018/11/pantaitanjunggelam_karimunjawa_BoxBanner_1488789133-1.jpg'
  },
  {
    id: 'menjangan-kecil',
    name: 'Menjangan Kecil',
    tag: 'Coral Lagoon',
    description:
      'Crystal-clear emerald lagoon famous for its pristine white sand shoreline and vibrant coral reef gardens.',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/61/17/33/photo2jpg.jpg?w=1200&h=1200&s=1'
  },
  {
    id: 'cemara-besar',
    name: 'Cemara Besar',
    tag: 'Private Sandbar',
    description:
      'A serene uninhabited islet fringed by coastal casuarina (cemara) trees and shallow white sandbars for beachfront dining.',
    image:
      'https://cdn.masterdiskon.com/masterdiskon/blog/post/Pulau-Cemara-Besar-Keindahan-Pulau-dan-Perairan-Dangkal-di-Karimunjawa.jpg'
  },
  {
    id: 'nemo-spot',
    name: 'Nemo Spot',
    tag: 'Marine Life',
    description:
      'Sheltered reef gardens where vibrant orange-and-white clownfish dance gracefully among swaying sea anemones.',
    image:
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'mangrove-forest',
    name: 'Mangrove Forest',
    tag: 'Eco Exploration',
    description:
      'Elevated wooden boardwalks winding through lush coastal mangrove ecosystems and serene green canopy trails.',
    image:
      'https://www.joglowisata.com/wp-content/uploads/2020/03/Karimunjawa-Hutan-Mangrove.jpeg'
  },
  {
    id: 'bukit-love',
    name: 'Bukit Love',
    tag: 'Panoramic Peak',
    description:
      'Elevated hilltop viewpoint featuring the iconic KARIMUNJAWA monument overlooking lush greenery and the turquoise archipelago.',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/63/c5/19/karimunjawa-love-hill.jpg?w=900&h=500&s=1'
  },
  {
    id: 'pantai-bobby',
    name: 'Pantai Bobby',
    tag: 'Sunrise Haven',
    description:
      'Peaceful eastern shoreline welcoming the first warm golden rays of dawn across calm glassy tides.',
    image:
      'https://image.idn.media/post/20221017/239044944-831693844404175-333832471105198781-n-d7a5cfe6be371380223a4ffc73ad4e08-57f543ce3b98d5a9305f22aedcbbc84e.jpg'
  }
];

// ============================================================================
// DETAILED 4-DAY ITINERARY DATA
// ============================================================================

const ITINERARY_DAYS = [
  {
    day: 'DAY 01',
    shortTitle: 'ARRIVAL & GOLDEN SUNSET',
    headline: 'Welcome to Paradise',
    highlight: 'Island Arrival & Golden Sunset',
    coverImage:
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Cross the Java Sea into the tranquil archipelago of Karimunjawa, settle into Halo Sustainable Resort, and chase your first tropical golden hour.',
    activities: [
      {
        time: '07.00 - 09.00',
        title: 'Pick-Up & Transfer to Jepara Harbor',
        description:
          'Comfortable guest pick-up and private transfer to Kartini Harbor in Jepara for ferry boarding preparation.',
        icon: Compass
      },
      {
        time: '09.00 - 11.30',
        title: 'Departure from Jepara',
        description:
          'Set sail across the sparkling waters of the Java Sea toward the Karimunjawa archipelago.',
        icon: Anchor
      },
      {
        time: '11.31 - 13.00',
        title: 'Welcome Lunch',
        description:
          'Enjoy a freshly prepared island lunch upon arrival before heading to your resort.',
        icon: Utensils
      },
      {
        time: '13.01 - 15.00',
        title: 'Check-In at Halo Sustainable Resort',
        description:
          'Arrive at Halo Sustainable Resort, complete your check-in, and refresh for your afternoon coastal exploration.',
        icon: Home
      },
      {
        time: '15.01 - 18.30',
        title: 'Golden Sunset Exploration (Batu Topeng, Tanjung Gelam, Sunset Beach)',
        description:
          'Visit three iconic western shoreline viewpoints to witness dramatic coastal rocks, leaning palms, and breathtaking sunset horizons.',
        spots: ['Batu Topeng', 'Tanjung Gelam', 'Sunset Beach'],
        icon: Sunset
      },
      {
        time: '18.31 - 20.00',
        title: 'Seafood Dinner at Alun-Alun',
        description:
          'Savor freshly grilled local Karimunjawa seafood delicacies in the lively evening atmosphere of Alun-Alun.',
        icon: Utensils
      }
    ]
  },
  {
    day: 'DAY 02',
    shortTitle: 'PRIVATE ISLAND HOPPING & UNDERWATER ADVENTURE',
    headline: 'Dive Into the Blue',
    highlight: 'Private Boat, Island Hopping & Underwater Discovery',
    coverImage:
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Set sail aboard your private boat to explore uninhabited sandbars, coral gardens, marine conservation sanctuaries, and Nemo habitats.',
    activities: [
      {
        time: '07.00 - 08.00',
        title: 'Breakfast at Resort',
        description:
          'Enjoy a wholesome morning breakfast at Halo Sustainable Resort before a full day at sea.',
        icon: Sun
      },
      {
        time: '08.01 - 08.10',
        title: 'Transfer to Harbor for Snorkeling',
        description:
          'Short transfer to the harbor to board your dedicated private island-hopping boat.',
        icon: MapPin
      },
      {
        time: '08.11 - 10.00',
        title: 'Shark Conservation Sanctuary',
        description:
          'Visit the marine conservation center to observe reef sharks up close and learn about local ocean preservation.',
        icon: ShieldCheck
      },
      {
        time: '10.01 - 12.00',
        title: 'Private Sea Exploration',
        description:
          'Cruise through crystal-clear turquoise lagoons and vibrant coral reef gardens aboard your private vessel.',
        icon: Ship
      },
      {
        time: '12.01 - 14.00',
        title: 'Cemara Besar Island & Beachfront Lunch',
        description:
          'Unwind on the pristine white sandbar of Cemara Besar Island while enjoying a freshly served island lunch.',
        icon: Utensils
      },
      {
        time: '14.01 - 16.00',
        title: 'Snorkeling at Nemo Spot',
        description:
          'Dive into sheltered coral gardens with your private snorkeling guide to spot playful clownfish among sea anemones.',
        icon: Eye
      },
      {
        time: '16.00 - 16.30',
        title: 'Return to Resort',
        description:
          'Sail back to the harbor and transfer smoothly to Halo Sustainable Resort.',
        icon: Home
      },
      {
        time: '16.31 - 18.30',
        title: 'Leisure & Relaxation Time',
        description:
          'Free time to rest, freshen up, and enjoy the tranquil tropical ambiance of the resort.',
        icon: Leaf
      },
      {
        time: '18.30 - 20.00',
        title: 'Dinner at Resort',
        description:
          'Delight in a curated evening dinner served at Halo Sustainable Resort.',
        icon: Utensils
      }
    ]
  },
  {
    day: 'DAY 03',
    shortTitle: 'NATURE ESCAPE & STARRY NIGHT',
    headline: 'Beyond the Ocean',
    highlight: 'Mangrove Adventure, Sunset & Night Experience',
    coverImage:
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Immerse in lush coastal mangroves, unwind at your resort, watch sunset from Bukit Love, and gather around a beach bonfire beneath the stars.',
    activities: [
      {
        time: '07.00 - 08.00',
        title: 'Breakfast at Resort',
        description:
          'Start your morning with breakfast at the resort before venturing into Karimunjawa’s lush coastal nature.',
        icon: Sun
      },
      {
        time: '08.00 - 10.00',
        title: 'Mangrove Exploration & Photography',
        description:
          'Stroll along scenic wooden boardwalks through the tranquil mangrove forest and capture timeless nature photography.',
        icon: Camera
      },
      {
        time: '10.01 - 12.00',
        title: 'Return to Resort',
        description:
          'Head back to Halo Sustainable Resort for a relaxing late morning.',
        icon: Home
      },
      {
        time: '12.01 - 13.00',
        title: 'Lunch at Resort',
        description:
          'Enjoy a delicious midday meal at the resort.',
        icon: Utensils
      },
      {
        time: '13.01 - 15.00',
        title: 'Afternoon Rest & Resort Leisure',
        description:
          'Unwind at your own pace and enjoy the eco-luxury facilities of Halo Sustainable Resort.',
        icon: Leaf
      },
      {
        time: '15.01 - 18.30',
        title: 'Sunset Panorama & Dinner at Bukit Love',
        description:
          'Ascend to Bukit Love for sweeping hilltop views of the archipelago at sunset accompanied by dinner.',
        icon: Sunset
      },
      {
        time: '18.31 - 20.00',
        title: 'Beach Bonfire & Stargazing',
        description:
          'End the evening around a warm beach bonfire while gazing up at Karimunjawa’s clear, star-filled night sky.',
        icon: Flame
      }
    ]
  },
  {
    day: 'DAY 04',
    shortTitle: 'SUNRISE & FAREWELL',
    headline: 'One Last Sunrise',
    highlight: 'Sunrise, Local Souvenirs & Sweet Farewell',
    coverImage:
      'https://image.idn.media/post/20221017/239044944-831693844404175-333832471105198781-n-d7a5cfe6be371380223a4ffc73ad4e08-57f543ce3b98d5a9305f22aedcbbc84e.jpg',
    summary:
      'Greet the final dawn at Pantai Bobby, collect handcrafted island keepsakes, and sail home with lifelong memories.',
    activities: [
      {
        time: '04.30 - 06.30',
        title: 'Golden Sunrise at Pantai Bobby',
        description:
          'Begin your final morning watching the sun rise serenely over the calm eastern waters of Pantai Bobby.',
        icon: Sunrise
      },
      {
        time: '07.00 - 08.00',
        title: 'Breakfast at Resort',
        description:
          'Enjoy your final island breakfast at Halo Sustainable Resort.',
        icon: Utensils
      },
      {
        time: '08.01 - 09.30',
        title: 'Local Souvenir Shopping',
        description:
          'Browse authentic Karimunjawa handicrafts and local specialties to bring home as keepsakes.',
        icon: ShoppingBag
      },
      {
        time: '09.31 - 12.00',
        title: 'Packing & Check-Out Preparation',
        description:
          'Pack your belongings and complete check-out procedures at the resort.',
        icon: BedDouble
      },
      {
        time: '12.00 - 12.10',
        title: 'Transfer to Karimunjawa Harbor',
        description:
          'Depart from the resort to Karimunjawa Harbor for your return ferry crossing.',
        icon: MapPin
      },
      {
        time: '12.10 - 14.40',
        title: 'Return Ferry Crossing to Jepara',
        description:
          'Sail back across the Java Sea toward Kartini Harbor in Jepara.',
        icon: Ship
      },
      {
        time: '14.40 - 16.00',
        title: 'Drop-Off to Hotel or Airport',
        description:
          'Private onward transfer to your hotel or airport. Your exclusive journey with Sea U Sun Voyage concludes.',
        icon: Compass
      }
    ]
  }
];

// ============================================================================
// GALLERY ITEMS DATA
// ============================================================================

const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Island Life',
    title: 'Turquoise Shallows & Casuarina Sandbar',
    location: 'Cemara Besar Island',
    image:
      'https://cdn.masterdiskon.com/masterdiskon/blog/post/Pulau-Cemara-Besar-Keindahan-Pulau-dan-Perairan-Dangkal-di-Karimunjawa.jpg',
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 2,
    category: 'Underwater Adventure',
    title: 'Clownfish & Sea Anemone Sanctuary',
    location: 'Nemo Spot',
    image:
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=900&q=85',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 3,
    category: 'Tropical Sunset',
    title: 'Leaning Palms & Golden Sunset',
    location: 'Tanjung Gelam',
    image:
      'https://www.joglowisata.com/wp-content/uploads/2018/11/pantaitanjunggelam_karimunjawa_BoxBanner_1488789133-1.jpg',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 4,
    category: 'Nature Escape',
    title: 'Emerald Mangrove Canopy Walk',
    location: 'Karimunjawa Mangrove Forest',
    image:
      'https://www.joglowisata.com/wp-content/uploads/2020/03/Karimunjawa-Hutan-Mangrove.jpeg',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 5,
    category: 'Resort Experience',
    title: 'Eco-Luxury Tropical Sanctuary',
    location: 'Halo Sustainable Resort',
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/427629602.jpg?k=bc049849a2a37f647c6e2983af39955b7fcbea4cdd5db5afb478b4fb164923b2&o=',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 6,
    category: 'Underwater Adventure',
    title: 'Crystal Coral Lagoon & White Sands',
    location: 'Menjangan Kecil',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/61/17/33/photo2jpg.jpg?w=1200&h=1200&s=1',
    span: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 7,
    category: 'Tropical Sunset',
    title: 'Hilltop Archipelago Panorama & Sunset',
    location: 'Bukit Love',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/63/c5/19/karimunjawa-love-hill.jpg?w=900&h=500&s=1',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 8,
    category: 'Island Life',
    title: 'Volcanic Rocks & Clear Lagoon',
    location: 'Batu Topeng',
    image:
      'https://www.joglowisata.com/wp-content/uploads/2023/10/pantai-batu-topeng.jpg',
    span: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 9,
    category: 'Nature Escape',
    title: 'Beach Bonfire & Starry Night Sky',
    location: 'Karimunjawa Shore',
    image:
      'https://png.pngtree.com/thumb_back/fw800/background/20251121/pngtree-a-campfire-on-the-beach-at-sunset-with-starry-sky-above-image_20407147.webp',
    span: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 10,
    category: 'Island Life',
    title: 'Exclusive Sea U Sun Voyage Souvenir Kit',
    location: 'Complimentary Voyage Gift',
    image:
      'https://cdn.phototourl.com/anon/2026-11-28-454ad560-976c-4697-8616-cf544eda3717.jpg',
    span: 'md:col-span-2 md:row-span-1'
  }
];

// ============================================================================
// WHY CHOOSE SEA U SUN DATA
// ============================================================================

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Private Boat Experience',
    description:
      'Sail at your own unhurried pace aboard a dedicated private vessel reserved exclusively for your group.',
    icon: Ship
  },
  {
    title: 'Private Snorkeling Guide',
    description:
      'Explore vibrant coral gardens safely with an experienced personal marine guide and underwater documentation.',
    icon: Waves
  },
  {
    title: 'Curated Island Destinations',
    description:
      'Handpicked sandbars, hidden coves, and iconic sunset ridges chosen for maximum beauty and tranquility.',
    icon: Compass
  },
  {
    title: 'Comfortable Accommodation',
    description:
      'Unwind for three restful nights at Halo Sustainable Resort, blending eco-conscious design with tropical comfort.',
    icon: BedDouble
  },
  {
    title: 'Memorable Sunset & Sunrise',
    description:
      'Witness both golden dusk at Tanjung Gelam & Bukit Love and peaceful dawn light at Pantai Bobby.',
    icon: Sun
  },
  {
    title: 'Nature and Ocean Exploration',
    description:
      'A balanced harmony of marine reef discovery, mangrove walks, and stargazing by a coastal bonfire.',
    icon: Binoculars
  }
];

// ============================================================================
// UTILITY: CURRENCY FORMATTER
// ============================================================================

const formatIDR = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Scroll State
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Itinerary Day Tab State
  const [activeDayIndex, setActiveDayIndex] = useState(0);

  // Gallery Filter & Lightbox Modal State
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // WhatsApp Booking Form State
  const [formData, setFormData] = useState({
    fullName: '',
    whatsapp: '',
    email: '',
    departureDate: '',
    participants: 2,
    specialRequests: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [bookingFeedback, setBookingFeedback] = useState(null);

  // Inject Google Fonts (Montserrat & Manrope) + Smooth Scrolling
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Montserrat:wght@500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Sticky Navbar Appearance on Scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Destination', href: '#destination' },
    { label: 'Itinerary', href: '#itinerary' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' }
  ];

  const galleryCategories = [
    'All',
    'Island Life',
    'Underwater Adventure',
    'Tropical Sunset',
    'Nature Escape',
    'Resort Experience'
  ];

  const filteredGallery =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeDay = ITINERARY_DAYS[activeDayIndex];
  const totalEstimatedPrice = formData.participants * PACKAGE_INFO.pricePerPerson;

  // Handle Booking Form Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'participants' ? Math.max(1, parseInt(value || '1', 10)) : value
    }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const adjustParticipants = (delta) => {
    setFormData((prev) => ({
      ...prev,
      participants: Math.min(30, Math.max(1, prev.participants + delta))
    }));
  };

  // Validate & Launch WhatsApp Booking
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!formData.whatsapp.trim() || formData.whatsapp.replace(/\D/g, '').length < 8) {
      errors.whatsapp = 'Please enter a valid WhatsApp number.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.departureDate) {
      errors.departureDate = 'Please select your preferred departure date.';
    }
    if (!formData.participants || formData.participants < 1) {
      errors.participants = 'At least 1 participant is required.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const formattedTotal = formatIDR(totalEstimatedPrice);
    const specialReqText = formData.specialRequests.trim()
      ? `\nSpecial Requests: ${formData.specialRequests.trim()}`
      : '';

    const message = `Hello Sea U Sun Voyage!
I would like to book The Ultimate Karimunjawa Escape.
Name: ${formData.fullName.trim()}
WhatsApp: ${formData.whatsapp.trim()}
Email: ${formData.email.trim()}
Departure Date: ${formData.departureDate}
Participants: ${formData.participants} Person(s)
Total Estimated Price: ${formattedTotal}${specialReqText}
Please provide more information about the booking process.
Thank you!`;

    const whatsappUrl = `https://wa.me/${PACKAGE_INFO.whatsappAdminNumber}?text=${encodeURIComponent(
      message
    )}`;

    setBookingFeedback({
      url: whatsappUrl,
      total: formattedTotal,
      name: formData.fullName.trim()
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  // Quick Floating WhatsApp URL
  const quickWhatsappUrl = `https://wa.me/${PACKAGE_INFO.whatsappAdminNumber}?text=${encodeURIComponent(
    'Hello Sea U Sun Voyage! I would like to inquire about The Ultimate Karimunjawa Escape (4D3N).'
  )}`;

  return (
    <div className="min-h-screen bg-white font-['Manrope'] text-slate-800 antialiased selection:bg-sky-500 selection:text-white">
      {/* ====================================================================
          1. STICKY MODERN NAVIGATION BAR
      ==================================================================== */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 py-3.5 shadow-[0_8px_30px_rgba(7,30,46,0.08)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#071E2E]/80 via-[#071E2E]/40 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo light={!scrolled} />

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-semibold tracking-wide transition-colors duration-200 ${
                  scrolled
                    ? 'text-[#071E2E]/80 hover:text-sky-600'
                    : 'text-white/90 hover:text-amber-300'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href="#booking"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/40 sm:inline-flex"
            >
              <span>Book Your Journey</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`inline-flex items-center justify-center rounded-xl p-2.5 transition-colors lg:hidden ${
                scrolled
                  ? 'bg-slate-100 text-[#071E2E] hover:bg-slate-200'
                  : 'bg-white/15 text-white backdrop-blur-md hover:bg-white/25'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-6 shadow-2xl lg:hidden">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold text-[#071E2E] transition-colors hover:text-sky-600"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-md"
                >
                  <span>Book Your Journey</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          2. HERO SECTION (FULL-SCREEN TROPICAL KARIMUNJAWA LANDING)
      ==================================================================== */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#071E2E] pt-24 pb-16"
      >
        {/* Full-Screen Tropical Karimunjawa Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=2000&q=85"
            alt="Crystal clear turquoise waters of Karimunjawa archipelago"
            className="h-full w-full scale-105 object-cover object-center transition-transform duration-[12000ms] ease-out"
          />
          {/* Deep Ocean Gradient Overlay for Editorial Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071E2E]/90 via-[#071E2E]/65 to-[#071E2E]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071E2E] via-transparent to-[#071E2E]/40" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Editorial Kicker */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              <Sun className="h-4 w-4 text-amber-400" />
              <span className="font-['Montserrat'] text-xs font-bold tracking-[0.26em] text-amber-300 uppercase">
                ESCAPE TO PARADISE
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="font-['Montserrat'] text-4xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Your 4 Days, 3 Nights Journey to{' '}
              <span className="bg-gradient-to-r from-sky-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">
                Karimunjawa.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg md:text-xl">
              Discover crystal-clear waters, hidden island escapes, breathtaking sunsets, and
              unforgettable ocean adventures with Sea U Sun Voyage.
            </p>

            {/* Dual CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#package"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#071E2E] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-50"
              >
                <span>Explore The Journey</span>
                <ChevronRight className="h-4 w-4 text-sky-600" />
              </a>
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-600/50"
              >
                <span>Book Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Glassmorphic Key Trip Specs Bar */}
          <div className="mt-14 grid grid-cols-1 gap-4 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl sm:grid-cols-3 sm:p-7 lg:max-w-4xl">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4 sm:border-r sm:border-b-0 sm:pr-4 sm:pb-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500/20 text-sky-300">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Destination
                </p>
                <p className="mt-0.5 font-['Montserrat'] text-base font-bold text-white">
                  Karimunjawa, Indonesia
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-white/10 pb-4 sm:border-r sm:border-b-0 sm:px-4 sm:pb-0">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-500/20 text-teal-300">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Duration
                </p>
                <p className="mt-0.5 font-['Montserrat'] text-base font-bold text-white">
                  4 Days 3 Nights
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:pl-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                  Package Price
                </p>
                <p className="mt-0.5 font-['Montserrat'] text-lg font-extrabold text-amber-300">
                  IDR 4,550,000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. ABOUT SEA U SUN SECTION (SOFT SAND BEIGE EDITORIAL)
      ==================================================================== */}
      <section id="about" className="bg-[#F7F3EB] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Imagery Collage */}
            <div className="relative lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=900&q=85"
                    alt="Leaning coconut palms and white sand beach at Tanjung Gelam Karimunjawa"
                    className="h-80 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-96"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-4 pt-8">
                  <div className="overflow-hidden rounded-3xl shadow-xl">
                    <img
                      src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=700&q=85"
                      alt="Clownfish and coral reefs at Nemo Spot Karimunjawa"
                      className="h-44 w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-52"
                    />
                  </div>
                  <div className="rounded-3xl bg-[#071E2E] p-6 text-white shadow-xl">
                    <p className="font-['Montserrat'] text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                      OUR PHILOSOPHY
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200 italic">
                      &ldquo;Find Your Sea, Follow Your Sun.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Storytelling & 3 Core Values */}
            <div className="lg:col-span-6">
              <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-sky-700 uppercase">
                ABOUT SEA U SUN VOYAGE
              </span>
              <h2 className="mt-3 font-['Montserrat'] text-3xl leading-tight font-extrabold text-[#071E2E] sm:text-4xl lg:text-[2.75rem]">
                More Than a Trip, It&apos;s a Journey.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                Sea U Sun Voyage invites you to experience the beauty of Karimunjawa through
                meaningful island adventures. From exploring pristine beaches and discovering
                underwater life to enjoying peaceful sunsets and unforgettable nights under the
                stars, every moment is designed to create a memorable journey.
              </p>

              {/* 3 Core Values */}
              <div className="mt-9 space-y-5">
                <div className="flex items-start gap-4 rounded-2xl border border-[#E5DEC9] bg-white/85 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                    <Compass className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-['Montserrat'] text-base font-bold text-[#071E2E]">
                      Ocean Adventure
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      Explore beautiful islands, discover marine biodiversity, and enjoy exciting
                      snorkeling experiences.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#E5DEC9] bg-white/85 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                    <Ship className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-['Montserrat'] text-base font-bold text-[#071E2E]">
                      Private Experience
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      Enjoy a more personal and comfortable journey with private boat trips and
                      professional snorkeling guides.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#E5DEC9] bg-white/85 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
                    <Leaf className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-['Montserrat'] text-base font-bold text-[#071E2E]">
                      Sustainable Journey
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      Appreciate the beauty of nature while encouraging responsible and sustainable
                      tourism experiences.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. FEATURED DESTINATIONS SECTION (8 CURATED KARIMUNJAWA GEMS)
      ==================================================================== */}
      <section id="destination" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-sky-600 uppercase">
              CURATED ISLAND STOPS
            </span>
            <h2 className="mt-3 font-['Montserrat'] text-3xl font-extrabold text-[#071E2E] sm:text-4xl lg:text-5xl">
              Discover the Beauty of Karimunjawa
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Eight handpicked coastal sanctuaries, coral reefs, and scenic viewpoints included in
              your private 4-day voyage.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATIONS.map((dest) => (
              <article
                key={dest.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071E2E]/85 via-[#071E2E]/20 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wide text-[#071E2E] backdrop-blur-md">
                    {dest.tag}
                  </span>
                  <div className="absolute right-4 bottom-4 left-4">
                    <h3 className="font-['Montserrat'] text-xl font-bold text-white">
                      {dest.name}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed text-slate-600">{dest.description}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-sky-600">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Karimunjawa Archipelago</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. EXCLUSIVE TOUR PACKAGE (SINGLE SIGNATURE PRODUCT CARD)
      ==================================================================== */}
      <section
        id="package"
        className="relative overflow-hidden bg-gradient-to-b from-[#F7F3EB] to-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-orange-600 uppercase">
              ONE SIGNATURE VOYAGE
            </span>
            <h2 className="mt-3 font-['Montserrat'] text-3xl font-extrabold text-[#071E2E] sm:text-4xl">
              Our Exclusive Karimunjawa Journey
            </h2>
          </div>

          {/* Single Premium Editorial Package Card */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_70px_rgba(7,30,46,0.12)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual Showcase Side */}
              <div className="relative min-h-[340px] lg:col-span-5 lg:min-h-full">
                <img
                  src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/427629602.jpg?k=bc049849a2a37f647c6e2983af39955b7fcbea4cdd5db5afb478b4fb164923b2&o="
                  alt="Halo Sustainable Resort and Tropical Island Escape in Karimunjawa"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071E2E]/90 via-[#071E2E]/30 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-1.5 font-['Montserrat'] text-xs font-extrabold tracking-[0.18em] text-white uppercase shadow-lg">
                    <Sparkles className="h-3.5 w-3.5" />
                    EXCLUSIVE JOURNEY
                  </span>
                </div>

                {/* Bottom Resort Highlight */}
                <div className="absolute right-6 bottom-6 left-6 text-white">
                  <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
                    CURATED ECO-LUXURY STAY
                  </p>
                  <p className="mt-1 font-['Montserrat'] text-xl font-bold">
                    {PACKAGE_INFO.accommodation}
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    All-inclusive island hopping, private boat & guided snorkeling
                  </p>
                </div>
              </div>

              {/* Package Specifications & Pricing Side */}
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-sky-50 px-3.5 py-1 text-xs font-bold tracking-wider text-sky-700 uppercase">
                      ALL-IN PRIVATE EXPERIENCE
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      Jepara — Karimunjawa Roundtrip
                    </span>
                  </div>

                  <h3 className="mt-4 font-['Montserrat'] text-2xl font-extrabold tracking-tight text-[#071E2E] sm:text-3xl lg:text-4xl">
                    {PACKAGE_INFO.name}
                  </h3>

                  {/* Key Package Attributes */}
                  <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex items-start gap-3.5 rounded-2xl bg-slate-50 p-4">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                      <div>
                        <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                          Duration
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#071E2E]">
                          {PACKAGE_INFO.duration}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl bg-slate-50 p-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                      <div>
                        <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                          Destination
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#071E2E]">
                          {PACKAGE_INFO.destination}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl bg-slate-50 p-4 sm:col-span-2">
                      <BedDouble className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                      <div>
                        <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                          Accommodation
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#071E2E]">
                          {PACKAGE_INFO.accommodation}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl bg-slate-50 p-4 sm:col-span-2">
                      <Compass className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                      <div>
                        <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                          Signature Experience
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed font-semibold text-[#071E2E]">
                          {PACKAGE_INFO.experience}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:col-span-2">
                      <ShoppingBag className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                      <div>
                        <p className="text-xs font-bold tracking-wider text-amber-700 uppercase">
                          Complimentary Exclusive Souvenir
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed font-semibold text-[#071E2E]">
                          {PACKAGE_INFO.exclusiveSouvenir}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price & Action Footer */}
                <div className="mt-8 flex flex-col justify-between gap-6 border-t border-slate-100 pt-8 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Package Price
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-['Montserrat'] text-3xl font-extrabold text-[#071E2E] sm:text-4xl">
                        {PACKAGE_INFO.formattedPriceShort}
                      </span>
                      <span className="text-sm font-medium text-slate-500">/ person</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#itinerary"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#071E2E] px-7 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-900"
                    >
                      <span>View Full Itinerary</span>
                      <ChevronRight className="h-4 w-4" />
                    </a>
                    <a
                      href="#booking"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Book Now</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. DETAILED 4-DAY INTERACTIVE ITINERARY TIMELINE
      ==================================================================== */}
      <section id="itinerary" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-sky-600 uppercase">
              DAY-BY-DAY VOYAGE TIMELINE
            </span>
            <h2 className="mt-3 font-['Montserrat'] text-3xl font-extrabold text-[#071E2E] sm:text-4xl lg:text-5xl">
              Your 4-Day Island Itinerary
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Thoughtfully paced with flexible timings so you can immerse yourself completely in
              every island, reef, and sunset.
            </p>
          </div>

          {/* Interactive Day Selector Tabs */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {ITINERARY_DAYS.map((item, idx) => {
              const isActive = idx === activeDayIndex;
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setActiveDayIndex(idx)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                    isActive
                      ? 'border-[#071E2E] bg-[#071E2E] text-white shadow-xl shadow-[#071E2E]/15'
                      : 'border-slate-200 bg-[#F7F3EB]/60 text-[#071E2E] hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`font-['Montserrat'] text-xs font-extrabold tracking-widest uppercase ${
                      isActive ? 'text-amber-400' : 'text-sky-600'
                    }`}
                  >
                    {item.day}
                  </span>
                  <span className="mt-1 font-['Montserrat'] text-sm font-bold sm:text-base">
                    {item.headline}
                  </span>
                  <span
                    className={`mt-1 line-clamp-1 text-xs ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {item.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Day Content Panel */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Sticky Visual Day Summary Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 overflow-hidden rounded-3xl border border-slate-200 bg-[#071E2E] text-white shadow-xl">
                <div className="relative h-64 sm:h-72">
                  <img
                    src={activeDay.coverImage}
                    alt={`${activeDay.day} - ${activeDay.headline}`}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071E2E] via-[#071E2E]/30 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="rounded-full bg-amber-500 px-3.5 py-1 font-['Montserrat'] text-xs font-extrabold tracking-widest text-white uppercase">
                      {activeDay.day}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-xs font-bold tracking-[0.2em] text-sky-300 uppercase">
                    {activeDay.shortTitle}
                  </p>
                  <h3 className="mt-2 font-['Montserrat'] text-2xl font-extrabold sm:text-3xl">
                    &ldquo;{activeDay.headline}&rdquo;
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {activeDay.summary}
                  </p>

                  {/* Day Highlight Callout */}
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                    <p className="text-[11px] font-bold tracking-widest text-amber-300 uppercase">
                      DAY HIGHLIGHT
                    </p>
                    <p className="mt-1 font-['Montserrat'] text-sm font-bold text-white">
                      {activeDay.highlight}
                    </p>
                  </div>

                  {/* Quick Prev/Next Day Controls */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDayIndex(
                          (prev) => (prev - 1 + ITINERARY_DAYS.length) % ITINERARY_DAYS.length
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 transition-colors hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous Day</span>
                    </button>
                    <span className="text-xs font-semibold text-slate-400">
                      {activeDayIndex + 1} of {ITINERARY_DAYS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDayIndex((prev) => (prev + 1) % ITINERARY_DAYS.length)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 transition-colors hover:text-amber-200"
                    >
                      <span>Next Day</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Vertical Timeline */}
            <div className="lg:col-span-7">
              <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-6 before:w-0.5 before:bg-gradient-to-b before:from-sky-500 before:via-teal-400 before:to-amber-400">
                {activeDay.activities.map((activity, index) => {
                  const IconComponent = activity.icon;
                  return (
                    <div
                      key={`${activeDay.day}-${index}`}
                      className="group relative flex items-start gap-5 pl-1"
                    >
                      {/* Timeline Node Icon */}
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-white bg-gradient-to-br from-[#071E2E] to-sky-800 text-white shadow-md transition-transform duration-300 group-hover:scale-110">
                        <IconComponent className="h-5 w-5 text-amber-300" />
                      </div>

                      {/* Timeline Activity Card */}
                      <div className="flex-1 rounded-2xl border border-slate-100 bg-[#F7F3EB]/55 p-5 transition-all duration-300 group-hover:border-sky-200 group-hover:bg-white group-hover:shadow-md">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100/80 px-3 py-0.5 text-[11px] font-bold text-sky-800">
                            <Clock className="h-3 w-3" />
                            {activity.time}
                          </span>
                          <span className="text-xs font-bold text-slate-400">
                            Step 0{index + 1}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-['Montserrat'] text-lg font-bold text-[#071E2E]">
                          {activity.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {activity.description}
                        </p>

                        {activity.spots && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {activity.spots.map((spot) => (
                              <span
                                key={spot}
                                className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800"
                              >
                                <MapPin className="h-3 w-3 text-amber-600" />
                                {spot}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          7. GALLERY SECTION WITH CATEGORY FILTER & LIGHTBOX
      ==================================================================== */}
      <section id="gallery" className="bg-[#F7F3EB] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-sky-700 uppercase">
                VISUAL STORIES
              </span>
              <h2 className="mt-2 font-['Montserrat'] text-3xl font-extrabold text-[#071E2E] sm:text-4xl">
                Moments From Karimunjawa
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 md:justify-end">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    selectedCategory === cat
                      ? 'bg-[#071E2E] text-white shadow-md'
                      : 'bg-white text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Bento / Masonry Grid */}
          <div className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-3xl bg-slate-200 text-left shadow-sm focus:outline-none ${
                  selectedCategory === 'All' ? item.span : 'col-span-1 row-span-1'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071E2E]/85 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute right-5 bottom-5 left-5">
                  <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-[10px] font-bold tracking-wider text-amber-300 uppercase backdrop-blur-md">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-['Montserrat'] text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300">{item.location}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E2E]/95 p-4 backdrop-blur-lg"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-[#0B2D42] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75"
                aria-label="Close Lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={filteredGallery[lightboxIndex].image}
                alt={filteredGallery[lightboxIndex].title}
                className="max-h-[75vh] w-full object-contain bg-black"
              />

              <div className="flex items-center justify-between gap-4 p-6 text-white">
                <div>
                  <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                    {filteredGallery[lightboxIndex].category} •{' '}
                    {filteredGallery[lightboxIndex].location}
                  </span>
                  <h3 className="mt-1 font-['Montserrat'] text-lg font-bold">
                    {filteredGallery[lightboxIndex].title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (prev) => (prev - 1 + filteredGallery.length) % filteredGallery.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev + 1) % filteredGallery.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ====================================================================
          8. WHY CHOOSE SEA U SUN VOYAGE
      ==================================================================== */}
      <section className="bg-[#071E2E] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-amber-400 uppercase">
              THE SEA U SUN DIFFERENCE
            </span>
            <h2 className="mt-3 font-['Montserrat'] text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Why Choose Sea U Sun Voyage
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Crafted for discerning travelers seeking privacy, authenticity, and effortless island
              luxury.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.08]"
                >
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-teal-500/20 text-sky-300 transition-colors group-hover:text-amber-300">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-['Montserrat'] text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Complimentary Exclusive Souvenir Kit Showcase */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-r from-white/[0.08] via-white/[0.05] to-amber-500/10 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-xl lg:col-span-5">
                <img
                  src="https://cdn.phototourl.com/anon/2026-11-28-454ad560-976c-4697-8616-cf544eda3717.jpg"
                  alt="Exclusive Sea U Sun Voyage Souvenir Kit"
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 px-3.5 py-1 font-['Montserrat'] text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  COMPLIMENTARY VOYAGE GIFT
                </span>
                <h3 className="mt-3 font-['Montserrat'] text-2xl font-extrabold text-white sm:text-3xl">
                  Exclusive Sea U Sun Voyage Souvenir Kit
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Every guest receives a curated Sea U Sun Voyage keepsake bundle crafted for your
                  tropical island adventure and memorable return home:
                </p>
                <div className="mt-5 grid grid-cols-1 gap-2.5 text-xs font-semibold text-slate-200 sm:grid-cols-2 sm:text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Custom Woven Mesh Beach Tote</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Insulated Travel Tumbler (4D3N Edition)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Waterproof Karimunjawa Phone Pouch</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>UV Sunnies with Drawstring Pouch</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Engraved Wooden Logo Keychain</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Artisanal Local Gift Box & Postcard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          9. WHATSAPP BOOKING SYSTEM SECTION
      ==================================================================== */}
      <section id="booking" className="bg-[#F7F3EB] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-orange-600 uppercase">
              RESERVE YOUR ESCAPE
            </span>
            <h2 className="mt-3 font-['Montserrat'] text-3xl font-extrabold text-[#071E2E] sm:text-4xl lg:text-5xl">
              Book Your Karimunjawa Journey
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Complete your travel details below to generate an instant WhatsApp reservation with
              our personal voyage concierge.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <form
              onSubmit={handleBookingSubmit}
              noValidate
              className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xl sm:p-10 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold tracking-wider text-[#071E2E] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Nadia Putri"
                    className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm font-medium text-[#071E2E] transition-colors focus:outline-none ${
                      formErrors.fullName
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-slate-200 bg-slate-50/60 focus:border-sky-500 focus:bg-white'
                    }`}
                  />
                  {formErrors.fullName && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {formErrors.fullName}
                    </p>
                  )}
                </div>

                {/* WhatsApp Number */}
                <div>
                  <label
                    htmlFor="whatsapp"
                    className="block text-xs font-bold tracking-wider text-[#071E2E] uppercase"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    placeholder="e.g. +62 812-3456-7890"
                    className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm font-medium text-[#071E2E] transition-colors focus:outline-none ${
                      formErrors.whatsapp
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-slate-200 bg-slate-50/60 focus:border-sky-500 focus:bg-white'
                    }`}
                  />
                  {formErrors.whatsapp && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {formErrors.whatsapp}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold tracking-wider text-[#071E2E] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. nadia@email.com"
                    className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm font-medium text-[#071E2E] transition-colors focus:outline-none ${
                      formErrors.email
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-slate-200 bg-slate-50/60 focus:border-sky-500 focus:bg-white'
                    }`}
                  />
                  {formErrors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">{formErrors.email}</p>
                  )}
                </div>

                {/* Preferred Departure Date */}
                <div>
                  <label
                    htmlFor="departureDate"
                    className="block text-xs font-bold tracking-wider text-[#071E2E] uppercase"
                  >
                    Preferred Departure Date *
                  </label>
                  <input
                    id="departureDate"
                    name="departureDate"
                    type="date"
                    value={formData.departureDate}
                    onChange={handleInputChange}
                    className={`mt-2 w-full rounded-2xl border px-4 py-3.5 text-sm font-medium text-[#071E2E] transition-colors focus:outline-none ${
                      formErrors.departureDate
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-slate-200 bg-slate-50/60 focus:border-sky-500 focus:bg-white'
                    }`}
                  />
                  {formErrors.departureDate && (
                    <p className="mt-1.5 text-xs font-semibold text-red-600">
                      {formErrors.departureDate}
                    </p>
                  )}
                </div>

                {/* Number of Participants */}
                <div>
                  <label
                    htmlFor="participants"
                    className="block text-xs font-bold tracking-wider text-[#071E2E] uppercase"
                  >
                    Number of Participants *
                  </label>
                  <div className="mt-2 flex items-center rounded-2xl border border-slate-200 bg-slate-50/60 p-1">
                    <button
                      type="button"
                      onClick={() => adjustParticipants(-1)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#071E2E] shadow-sm transition-colors hover:bg-slate-100"
                      aria-label="Decrease Participants"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="participants"
                      name="participants"
                      type="number"
                      min="1"
                      max="30"
                      value={formData.participants}
                      onChange={handleInputChange}
                      className="w-full bg-transparent text-center font-['Montserrat'] text-base font-extrabold text-[#071E2E] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => adjustParticipants(1)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#071E2E] shadow-sm transition-colors hover:bg-slate-100"
                      aria-label="Increase Participants"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="specialRequests"
                    className="block text-xs font-bold tracking-wider text-[#071E2E] uppercase"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    rows={3}
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    placeholder="Dietary preferences, honeymoon setup, hotel/airport pick-up location..."
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm font-medium text-[#071E2E] transition-colors focus:border-sky-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-orange-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/40"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Book Now via WhatsApp</span>
              </button>

              {bookingFeedback && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <p className="font-bold">
                    Booking summary prepared for {bookingFeedback.name} ({bookingFeedback.total})!
                  </p>
                  <p className="mt-1 text-xs text-emerald-700">
                    If WhatsApp did not open automatically,{' '}
                    <a
                      href={bookingFeedback.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline"
                    >
                      click here to send your booking message
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>

            {/* Live Package & Price Summary Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl bg-[#071E2E] p-7 text-white shadow-2xl sm:p-9">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 font-['Montserrat'] text-[11px] font-extrabold tracking-widest text-amber-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  LIVE BOOKING SUMMARY
                </span>

                <h3 className="mt-4 font-['Montserrat'] text-2xl font-extrabold">
                  {PACKAGE_INFO.name}
                </h3>

                <div className="mt-6 space-y-4 border-t border-b border-white/10 py-6 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Duration</span>
                    <span className="font-bold text-white">{PACKAGE_INFO.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Accommodation</span>
                    <span className="font-bold text-white">{PACKAGE_INFO.accommodation}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Price / Person</span>
                    <span className="font-bold text-white">{PACKAGE_INFO.formattedPrice}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Participants</span>
                    <span className="font-bold text-amber-300">
                      {formData.participants} Person(s)
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Total Estimated Price
                  </p>
                  <p className="mt-1 font-['Montserrat'] text-3xl font-extrabold text-amber-300 sm:text-4xl">
                    {formatIDR(totalEstimatedPrice)}
                  </p>
                </div>

                <div className="mt-7 space-y-2.5 rounded-2xl bg-white/5 p-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
                    <span>Includes Exclusive Sea U Sun Voyage Souvenir Kit</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
                    <span>Direct personal concierge via WhatsApp</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
                    <span>Flexible departure schedule tailored to you</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. CONTACT SECTION & GOOGLE MAPS
      ==================================================================== */}
      <section id="contact" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-['Montserrat'] text-xs font-bold tracking-[0.24em] text-sky-600 uppercase">
                GET IN TOUCH
              </span>
              <h2 className="mt-3 font-['Montserrat'] text-3xl leading-tight font-extrabold text-[#071E2E] sm:text-4xl">
                Let&apos;s Make Your Next Journey Unforgettable.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Have questions about ferry schedules from Jepara, private group departures, or
                special celebrations in Karimunjawa? Reach our team directly.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F7F3EB]/70 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071E2E] text-amber-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Sea U Sun Voyage
                    </p>
                    <p className="text-sm font-bold text-[#071E2E]">
                      Karimunjawa & Jepara, Central Java, Indonesia
                    </p>
                  </div>
                </div>

                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F7F3EB]/70 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      WhatsApp Concierge
                    </p>
                    <p className="text-sm font-bold text-[#071E2E]">
                      {PACKAGE_INFO.whatsappDisplayNumber}
                    </p>
                  </div>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F7F3EB]/70 p-4 transition-colors hover:border-sky-300 hover:bg-sky-50/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Instagram
                    </p>
                    <p className="text-sm font-bold text-[#071E2E]">@seausun.voyage</p>
                  </div>
                </a>

                <a
                  href="mailto:hello@seausunvoyage.com"
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F7F3EB]/70 p-4 transition-colors hover:border-amber-300 hover:bg-amber-50/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                      Email
                    </p>
                    <p className="text-sm font-bold text-[#071E2E]">hello@seausunvoyage.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Embedded Google Maps for Karimunjawa */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
                <iframe
                  title="Karimunjawa Archipelago Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126955.90829724096!2d110.37024185!3d-5.8473382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e73ce4d34014761%3A0x4027a76e3530280!2sKarimunjawa%2C%20Jepara%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          11. FOOTER
      ==================================================================== */}
      <footer className="bg-[#071E2E] pt-16 pb-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <BrandLogo footer />
              <p className="mt-4 font-['Montserrat'] text-sm font-bold tracking-wider text-amber-300">
                SEA U SUN VOYAGE
              </p>
              <p className="mt-1 text-xs text-slate-300 italic">
                &ldquo;Find Your Sea, Follow Your Sun.&rdquo;
              </p>
            </div>

            {/* Quick Links */}
            <nav
              className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-300"
              aria-label="Footer Quick Links"
            >
              <a href="#home" className="transition-colors hover:text-white">
                Home
              </a>
              <span className="text-white/20">|</span>
              <a href="#about" className="transition-colors hover:text-white">
                About
              </a>
              <span className="text-white/20">|</span>
              <a href="#destination" className="transition-colors hover:text-white">
                Destination
              </a>
              <span className="text-white/20">|</span>
              <a href="#itinerary" className="transition-colors hover:text-white">
                Itinerary
              </a>
              <span className="text-white/20">|</span>
              <a href="#gallery" className="transition-colors hover:text-white">
                Gallery
              </a>
              <span className="text-white/20">|</span>
              <a href="#contact" className="transition-colors hover:text-white">
                Contact
              </a>
            </nav>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 Sea U Sun Voyage. All Rights Reserved.</p>
            <p>Karimunjawa • Jepara • Central Java, Indonesia</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          12. FLOATING WHATSAPP CONCIERGE BUTTON
      ==================================================================== */}
      <a
        href={quickWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sea U Sun Voyage on WhatsApp"
        className="group fixed right-6 bottom-6 z-40 flex items-center gap-3 rounded-full bg-emerald-600 p-4 text-white shadow-2xl shadow-emerald-900/40 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 sm:px-5 sm:py-3.5"
      >
        <MessageCircle className="h-6 w-6 shrink-0" />
        <span className="hidden text-sm font-bold sm:inline">Chat Concierge</span>
      </a>
    </div>
  );
}