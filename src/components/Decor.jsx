// Scrapbook pieces: sparkle, stickers, tape, scribbles, stamps, headings.
import { motion } from 'motion/react'

export const toneClass = {
  burgundy: 'bg-burgundy text-silk-ivory',
  blushedEarth: 'bg-blushed-earth text-silk-ivory',
  roseBare: 'bg-rose-bare text-velvet-night',
  nudeEmber: 'bg-nude-ember text-velvet-night',
  feathers: 'bg-feathers text-velvet-night',
  silkIvory: 'bg-silk-ivory text-burgundy',
  honeyGold: 'bg-honey-gold text-velvet-night',
  sagebound: 'bg-sagebound text-velvet-night',
  deepOlive: 'bg-deep-olive text-silk-ivory',
  velvetNight: 'bg-velvet-night text-silk-ivory',
}

// The eight-point sparkle from the palette swatch.
export function Sparkle({ className = 'size-6', title, twinkle = false, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} ${twinkle ? 'twinkle' : ''}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
      {...rest}
    >
      <path d="M12 0 L13.1 9.4 L18.4 5.6 L14.6 10.9 L24 12 L14.6 13.1 L18.4 18.4 L13.1 14.6 L12 24 L10.9 14.6 L5.6 18.4 L9.4 13.1 L0 12 L9.4 10.9 L5.6 5.6 L10.9 9.4 Z" />
    </svg>
  )
}

export function Tape({ className = '', tone = '' }) {
  return <span aria-hidden="true" className={`tape ${tone ? `tape-${tone}` : ''} ${className}`} />
}

const shapeClass = {
  circle: 'rounded-full aspect-square px-3',
  pill: 'rounded-full px-4 py-1.5',
  label: 'rounded-md px-3 py-1.5',
  stamp: 'rounded-lg px-3 py-1.5 border-2 border-dashed border-current bg-transparent',
}

// A sticker that wiggles when hovered or pressed. Pass onClick to make it a button.
export function Sticker({ children, tone = 'honeyGold', shape = 'pill', tilt = -6, className = '', onClick, label, ...rest }) {
  const Tag = onClick ? motion.button : motion.span
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={label}
      style={{ rotate: tilt }}
      whileHover={{ rotate: tilt - 8, scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 14 }}
      className={`inline-flex select-none items-center justify-center text-center font-semibold leading-tight shadow-[var(--shadow-paper)] ${
        shape === 'stamp' ? '' : toneClass[tone]
      } ${shapeClass[shape]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Hand-drawn underline that draws itself when scrolled into view.
export function Scribble({ className = '', color = 'currentColor', variant = 'underline' }) {
  const paths = {
    underline: 'M3 14 C 40 4, 80 18, 120 9 S 190 6, 217 12',
    circle: 'M110 6 C 40 2, 6 18, 10 34 S 70 62, 120 58 S 214 44, 206 24 S 150 2, 96 8',
    arrow: 'M4 30 C 40 34, 90 22, 120 8 M104 4 L121 7 L114 22',
  }
  const viewBox = { underline: '0 0 220 22', circle: '0 0 220 64', arrow: '0 0 130 40' }[variant]
  return (
    <svg viewBox={viewBox} className={className} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <motion.path
        d={paths[variant]}
        stroke={color}
        strokeWidth={variant === 'circle' ? 2.5 : 3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      />
    </svg>
  )
}

export function Annotation({ children, className = '', arrow = 'left', tone = 'text-blushed-earth' }) {
  return (
    <span className={`hand inline-flex items-center gap-1 text-2xl ${tone} ${className}`}>
      {arrow === 'left' && <Scribble variant="arrow" className="h-6 w-12 -scale-x-100" />}
      <span>{children}</span>
      {arrow === 'right' && <Scribble variant="arrow" className="h-6 w-12" />}
    </span>
  )
}

export function Stamp({ children, className = '', tone = 'text-burgundy', tilt = -12 }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scale: 1.8, opacity: 0, rotate: tilt - 10 }}
      whileInView={{ scale: 1, opacity: 1, rotate: tilt }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.2 }}
      className={`inline-block rounded-md border-[3px] border-double border-current px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.2em] ${tone} ${className}`}
    >
      {children}
    </motion.span>
  )
}

export function SectionHeading({ kicker, title, note, as: Tag = 'h2', className = '', size = 'display-lg', align = 'left', id }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      {kicker && <p className="kicker mb-3">{kicker}</p>}
      <Tag id={id} className={size}>
        {title}
      </Tag>
      {note && <p className={`hand mt-3 text-2xl text-blushed-earth md:text-3xl ${align === 'center' ? '' : '-rotate-1'}`}>{note}</p>}
    </div>
  )
}

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Tag>
  )
}

export function PlatformIcon({ platform, className = 'size-4' }) {
  if (platform === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
        <path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.3 6.2V8.6a8 8 0 0 0 4.4 1.3V6.6a4.6 4.6 0 0 1-4.4-4.6Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ArrowIcon({ className = 'size-4', direction = 'right' }) {
  const rot = { right: 0, left: 180, up: -90, down: 90, 'up-right': -45 }[direction]
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}
