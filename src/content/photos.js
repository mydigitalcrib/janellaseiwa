// The photos Janella sent for the site (17 Dec 2026), as web copies in public/photos/:
// <name>.webp for the viewer and <name>-s.webp for the pages (scripts/prepare-photos.py
// makes both, with no camera or location data). Never add a photo that shows her baby.
//
// w, h: size of the large copy. focus: what a cropped frame keeps in view.
// people: who else is in it (asset manifest).
const add = (name, w, h, sw, focus, caption, alt, people = '') => ({ name, w, h, sw, focus, caption, alt, people })

const list = [
  add('diner', 1047, 1265, 560, '46% 26%', 'Janella', 'Janella smiling at a diner counter, chin on her hand, sunglasses on her head'),
  add('church', 959, 1194, 560, '46% 16%', 'With her husband', 'Janella in a pale yellow dress and her husband in a navy suit, smiling outside a stone church', 'her husband'),
  add('camera', 790, 1400, 451, '44% 22%', 'Behind the camera', 'Janella photographing with a flash and long lens beside a tall window'),
  add('look-up', 1359, 1400, 560, '50% 38%', '@janellaseiwa', 'Janella in a car, looking up, in a pale pink top'),
  add('magenta', 936, 1213, 560, '40% 24%', 'Janella', 'Janella laughing on a leather banquette, in a magenta dress'),
  add('garden', 1073, 1400, 560, '30% 24%', 'Janella', 'Janella smiling in the sun in a strapless black dress'),
  add('headshot', 1007, 1146, 560, '50% 30%', 'Janella', 'Janella smiling at home in a black top'),
  add('lift', 1052, 1400, 560, '46% 26%', 'With her husband', 'Janella’s husband lifting her up, both laughing', 'her husband'),
  add('braids', 1170, 1356, 560, '50% 34%', 'Janella', 'Janella smiling in a car, with long braids and a pink top'),
  add('hug', 1089, 1232, 560, '52% 22%', 'Wedding day', 'Janella in her wedding dress, hugging a woman in glasses, black and white', 'one other woman'),
  add('camera-2', 790, 1400, 451, '44% 22%', 'Checking the shot', 'Janella looking at the back of her camera beside a tall window'),
  add('sofa', 1179, 1400, 560, '46% 28%', 'Janella', 'Janella talking on a colourful leather sofa, in a striped knit'),
  add('cake', 1053, 1209, 560, '46% 24%', 'Wedding day', 'Janella and her husband cutting a tall white wedding cake, him laughing', 'her husband'),
  add('veil', 862, 1104, 560, '32% 22%', 'Wedding day', 'Janella laughing in her wedding dress and veil, a microphone in her hand', 'her husband and a guest, both from behind'),
  add('morning', 1100, 1324, 560, '62% 24%', 'Wedding day', 'Janella in her wedding dress, laughing with a woman in a pink coat', 'one other woman'),
  add('selfie', 1400, 1365, 560, '44% 40%', 'With her husband', 'A selfie of Janella laughing, her husband looking at her', 'her husband'),
  add('gold', 572, 1400, 327, '40% 22%', 'Janella', 'Janella at night in a gold satin dress'),
]

export const photos = Object.fromEntries(list.map((p) => [p.name, p]))
export const photoByName = (name) => photos[name] || null
export const photoFile = (p, small = false) => `photos/${p.name}${small ? '-s' : ''}.webp`

// The loose prints at the end of About, in the order they lie on the page
export const album = ['magenta', 'lift', 'camera', 'veil', 'diner', 'selfie', 'gold', 'morning', 'garden']
