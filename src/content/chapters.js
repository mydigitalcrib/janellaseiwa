// The four chapters: Janella's content pillars. They are the filters on Watch me
// (with each one's short line and brand fit) and the pillars on Work with me.
// evidence: posts on the site for the chapter (since 9 Dec 2026 only her ads and
// her studios' work); a quote whose post is no longer on the site keeps its `url`.
// Facts come from her public posts (docs/RESEARCH-AUDIT.md). "Brand fit" lines
// are suggestions for brands, not past partnerships.

export const chapters = [
  {
    id: 'love-and-laughter',
    number: '01',
    title: 'Love & Laughter',
    short: 'Her marriage, couple questions and a lot of banter.',
    annotation: 'the bit where we laugh till we cry',
    intro:
      'Janella’s marriage content is warm, funny and honest. A two-year anniversary throwback, couple questions that go sideways, and one-liners that land. Commenters on her couple posts single out the laughter.',
    themes: ['Marriage', 'Couple banter', 'Faith', 'Humour'],
    quote: {
      text: 'My joy and laughter has been multiplied, something I get to experience every day!',
      url: 'https://www.instagram.com/janellaseiwa/reel/DX6nykdMq-y/',
    },
    evidence: ['ig-tough-pills', 'tt-cant-get-enough'],
    brandFit: ['Home and lifestyle', 'Date-night food and drink', 'Couples’ experiences', 'Faith- and family-friendly brands'],
    interactive: 'laugh-lines',
  },
  {
    id: 'motherhood',
    number: '02',
    title: 'Motherhood',
    short: 'Life as a new mum, from sleep regressions to bottle refusals.',
    annotation: 'no perfect routines here',
    intro:
      'Milestones, sleep regressions, bottle battles and the small habits that help. Janella shares new motherhood honestly. She asks her community real questions, never lectures, and keeps her baby’s privacy front and centre.',
    themes: ['New mum life', 'Honest questions', 'Small habits', 'Milestones'],
    quote: {
      text: 'everything is a discovery, it’s beautiful to witness',
      url: 'https://www.instagram.com/janellaseiwa/p/DfkjeuwgKud/',
    },
    evidence: ['tt-grandma-era'],
    brandFit: ['Feeding and baby essentials', 'Home and kitchen', 'Wellbeing for new mums', 'Keepsakes and photo printing'],
    interactive: 'honest-notes',
    privacyNote:
      'Motherhood is shared on Janella’s terms: no routines, locations or close-ups that could identify her baby.',
  },
  {
    id: 'family-stories',
    number: '03',
    title: 'Family Stories',
    short: 'Her family, including her mum’s new life as a grandma.',
    annotation: 'Mum is the main character, honestly',
    intro:
      'Her mum stepping into her grandma era. The day her mum explained death to her as a three-year-old. Being back in the kitchen, and what “home” means now. Janella tells family stories with tenderness and humour.',
    themes: ['Her mum', 'Home', 'Faith and tradition', 'Memories'],
    quote: {
      text: 'One of my favourite things this year is seeing my mum embracing her grandma era',
      videoId: 'ig-grandma-era',
    },
    evidence: ['ig-grandma-era', 'ig-back-in-the-kitchen'],
    brandFit: ['Family days out', 'Seasonal and gifting', 'Home and kitchen', 'Family photography'],
    interactive: 'story-stack',
  },
  {
    id: 'creativity',
    number: '04',
    title: 'Creativity',
    short: 'Her photography and her two studios.',
    annotation: 'she shot it, she styled it, she directed it',
    intro:
      'Janella is just as at home behind the camera as in front of it. She founded CensoredVisions, a creative agency for photography, creative direction and 3D animation, and Cipher 5tudios, a photography and iPhone videography studio for weddings, events and brands across the UK and abroad.',
    themes: ['Photography', 'Creative direction', 'iPhone videography', 'Entrepreneurship'],
    quote: {
      text: 'great content isn’t really about the equipment. It’s about having the eye to recognise a moment before it disappears.',
      source: 'https://www.instagram.com/cipher.5tudios/reel/Dd4eUl2IvMz/',
      attribution: 'Cipher 5tudios',
    },
    evidence: ['cipher-iphone-wedding', 'cv-drunk-with-new-wine', 'cv-sanctification'],
    brandFit: ['Cameras and phones', 'Creative tools and apps', 'Events', 'Fashion and styling'],
    interactive: 'contact-sheet',
  },
]

// Her Instagram story highlights (as labelled on her profile, 8 Dec 2026).

// Short lines from her own captions, used for the "laugh lines" toy and stickers.

// Lines from her four-month post, for the "honest notes" sticky notes.

export function chapterById(id) {
  return chapters.find((c) => c.id === id) || null
}
