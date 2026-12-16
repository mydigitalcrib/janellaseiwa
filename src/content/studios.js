// Beyond the Camera: Janella's two creative businesses, from their public
// profiles and website (read 8 Dec 2026). Studio bookings go to each studio's
// own booking page; brand partnerships with Janella go to Michelle.

export const studios = [
  {
    id: 'censoredvisions',
    name: 'CensoredVisions',
    handle: '@censoredvisions',
    url: 'https://www.instagram.com/censoredvisions/',
    since: '2022',
    kind: 'Creative agency',
    services: ['Photography', 'Creative direction', '3D animation'],
    description:
      'A creative agency for editorial photography and creative direction: studio portraits, couple shoots, fashion and concept projects made with a team of stylists, make-up artists and designers.',
    projects: [
      { title: 'SANCTIFICATION', year: '2025–26', note: 'Scarf campaign photography for @di.mimo__', videoId: 'cv-sanctification' },
      { title: 'THE TRANSITION', year: '2024', note: 'Artist shoot with creative director @janelleamaki', url: 'https://www.instagram.com/censoredvisions/p/C9vGMuMuRta/' },
      { title: 'Wisdom for the wedding', year: '2024', note: 'A couple shoot', videoId: 'cv-wisdom-for-the-wedding' },
      { title: 'The Pink Print', year: '2023', note: 'Portrait series', url: 'https://www.instagram.com/censoredvisions/p/C0FAtU9N8u8/' },
      { title: 'Drunk with New Wine', year: '2023', note: 'A short film', videoId: 'cv-drunk-with-new-wine' },
    ],
  },
  {
    id: 'cipher',
    name: 'Cipher 5tudios',
    handle: '@cipher.5tudios',
    url: 'https://www.instagram.com/cipher.5tudios/',
    website: 'https://cipher5tudios.com/',
    bookingUrl: 'https://cipher5tudios.com/book-us/',
    since: '2024',
    kind: 'Photography and short-form video studio',
    services: ['Professional photography', 'iPhone videography', 'Reels', 'Social media live coverage'],
    occasions: ['Bridal', 'Events', 'Corporate', 'Graduation', 'Birthdays'],
    description:
      'A media studio for professional photography and short-form video, from weddings and graduations to conferences and brand events. Based in the UK, working “UK & abroad”.',
    motto: 'The beauty of your moments, for an imprint of a lifetime.',
    projects: [
      { title: 'David & Eva’s wedding', year: '2026', note: 'Documentary-style, shot on iPhone', videoId: 'cipher-iphone-wedding' },
      { title: 'Aniefiok & Patricia', year: '2026', note: 'Wedding photography', videoId: 'cipher-aniefiok-patricia' },
      { title: 'YOUTHCON26', year: '2026', note: 'Conference photography', url: 'https://www.instagram.com/niacerise/p/DZSVI3pDJaD/' },
      { title: 'Pilates with Jesus', year: '2025', note: 'Event recap reel', videoId: 'cipher-pilates-with-jesus' },
      { title: 'First year', year: '2024', note: '“2024 was a great first year for Cipher!”', videoId: 'cipher-first-year' },
    ],
    testimonials: [
      { quote: 'It’s easy to recommend you when you walk in the kind of excellence you do', by: 'Hayley Mulenda' },
      { quote: 'Your work truly captured the essence and importance of the event', by: 'Sandra Igwe' },
    ],
    testimonialSource: 'https://cipher5tudios.com/',
  },
]
