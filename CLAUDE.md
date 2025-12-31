# Gerardo's Construction LLC - Website Project

## Project Overview

Modern, dynamic single-page scrolling website for a Hispanic-owned, two-generation family-run **general contracting** business based in Indianapolis, Indiana. While they handle all aspects of construction, their **specialty is siding** - both commercial and residential installation, with particular expertise in difficult vinyl siding applications.

## Tech Stack

- **Runtime**: Bun
- **Framework**: Next.js 14+ (App Router)
- **UI Library**: React 18+
- **Component Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts/Graphs**: Recharts or Chart.js (for ROI visualizations)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

## Business Information

### Company Details
- **Name**: Gerardo's Construction LLC (placeholder)
- **Location**: Indianapolis, Indiana
- **Type**: Hispanic-owned, family business (2 generations)
- **Established**: [To be determined]
- **Status**: Fully Insured, Well-known in Indianapolis

### Origin Story & Heritage
**Roots in Jalisco, Mexico → Flourishing in Indianapolis**

The family's construction legacy began not in Indianapolis, but in Jalisco, Mexico—where generations learned the value of honest, hard work long before ever touching American soil. In Jalisco, work ethic wasn't just a phrase; it was a way of life passed down from father to son, from grandfather to grandson.

**Core Values Inherited from Jalisco**:
- **Trabajo Honesto** (Honest Work) - Do the job right, even when no one is watching
- **Palabra de Honor** (Word of Honor) - Your handshake is your contract
- **Orgullo en el Oficio** (Pride in the Craft) - Every nail, every board, every seam matters
- **Familia Primero** (Family First) - Treat every customer's home like your own family's

**The Indianapolis Chapter**:
When the family established roots in Indianapolis, they brought these generational principles with them. What makes this business unique isn't just skill—it's the unbroken chain of values transferred from generation to generation:

- **Generation 1 (Jalisco)**: Learned discipline, craftsmanship, and integrity through traditional construction methods
- **Generation 2 (Bridge)**: Combined old-world values with American opportunity and modern techniques
- **Generation 3 (Indianapolis)**: Now carries the legacy forward, applying timeless principles to contemporary construction

**What This Means for Customers**:
- You're not hiring a contractor—you're hiring a family legacy
- The same values that built homes in Jalisco build homes in Indianapolis
- Honest estimates, quality work, and treating your home with respect isn't a policy—it's in their blood
- Two generations standing behind every project

### Services

#### General Contracting (Full Service)
- New construction
- Home additions & expansions
- Kitchen & bathroom remodeling
- Basement finishing
- Deck & patio construction
- Roofing
- Window & door installation
- Concrete & masonry work
- Structural repairs
- Commercial build-outs

#### Siding (SPECIALTY)
- Commercial siding installation
- Residential siding installation
- **Expert Specialty**: Vinyl siding (especially difficult/complex installations)
- Insulated vinyl siding
- Fiber cement siding (James Hardie, etc.)
- Wood & engineered wood siding
- Metal/aluminum siding
- Siding repair and replacement
- Storm damage repair
- Free estimates and consultations

### Unique Selling Points
- **Jalisco Heritage**: Values forged in Mexico, perfected in Indianapolis
- **Generational Knowledge**: Skills and principles passed down through family
- **Trabajo Honesto**: Honest work ethic that's in their blood, not a policy
- **Two Generations Strong**: Father-son (or family) team working together
- Specialists in hard-to-install vinyl siding
- Fully licensed and insured
- Strong reputation throughout Indianapolis
- Bilingual services (English/Spanish) — "Se Habla Español"
- Your handshake is their contract (Palabra de Honor)

## Website Structure (Single Page Sections)

### 1. Hero Section
- Full-viewport animated hero
- Company name with dynamic text animations
- Tagline emphasizing family legacy and expertise
- Call-to-action buttons (Get Quote, Call Now)
- Background: Construction imagery with overlay
- Floating animated elements (tools, siding patterns)

### 2. About Us / Family Legacy (JALISCO TO INDIANAPOLIS)
- **Origin story**: Roots in Jalisco, Mexico
- **Generational journey**: Jalisco → Bridge Generation → Indianapolis
- Interactive timeline showing the family's path
- Core values section with Spanish phrases:
  - "Trabajo Honesto" (Honest Work)
  - "Palabra de Honor" (Word of Honor)
  - "Orgullo en el Oficio" (Pride in the Craft)
  - "Familia Primero" (Family First)
- Family photos placeholder (Jalisco heritage + Indianapolis team)
- Map visual: Jalisco, Mexico → Indianapolis, Indiana
- Animated counters (years of combined experience, projects completed, satisfied customers)
- Quote block: "The same values that built homes in Jalisco build homes in Indianapolis"
- Highlight: "You're not hiring a contractor—you're hiring a family legacy"

### 3. Services Section
- **Two-tier layout**: General Contracting + Siding Specialty
- Service cards with hover animations
- General contracting services grid
- Siding specialty highlighted section (larger, featured)
- Commercial vs Residential breakdown
- Vinyl siding expertise callout
- Before/after image sliders
- Animated icons for each service

### 4. ROI Investment Section (KEY FEATURE)
- **Interactive graphs showing**:
  - Energy savings from new siding (monthly/yearly)
  - Home value increase percentages
  - ROI timeline visualization
  - Cost comparison: repair vs replace
  - Material comparison charts (vinyl vs other materials)
- Animated number counters
- Dynamic chart animations on scroll
- Calculator widget for estimated savings

### 5. Interactive Siding Configurator (DRAGGABLE FEATURE)
- **User can cursor-grab and drag elements**
- Virtual house facade with draggable siding swatches
- Drag-and-drop material samples onto house preview
- Real-time visualization of different siding options
- Before/after slider user can grab and pull
- Price estimate updates as materials are selected
- Visual indicators: grab cursor, glow effects, "drag me" hints
- Physics-based momentum when releasing dragged items
- Touch-friendly for mobile users

### 6. Portfolio/Gallery
- Project showcase grid
- Filterable by type (commercial/residential/general contracting)
- Lightbox functionality
- Before/after comparisons
- Animated transitions

### 7. Testimonials
- Customer reviews carousel
- Star ratings with animations
- Google/Yelp integration placeholders
- Video testimonial placeholders

### 8. Why Choose Us
- Animated feature cards
- Insurance badge
- Family-owned badge
- Indianapolis local badge
- Bilingual service badge
- Satisfaction guarantee

### 9. Service Area Map
- Indianapolis area coverage
- Animated map markers
- Service radius visualization

### 10. Contact Form (CONSTRUCTION-SPECIFIC)
Required form fields:
```
- Full Name*
- Email*
- Phone Number*
- Preferred Contact Method (Call/Text/Email)
- Property Type (Residential/Commercial)*
- Property Address
- Project Type:
  [ ] New Siding Installation
  [ ] Siding Repair
  [ ] Siding Replacement
  [ ] Inspection/Assessment
  [ ] Other
- Siding Material Interest:
  [ ] Vinyl (Standard)
  [ ] Vinyl (Premium/Insulated)
  [ ] Fiber Cement
  [ ] Wood
  [ ] Metal
  [ ] Not Sure - Need Consultation
- Approximate Square Footage
- Number of Stories (1/2/3+)
- Current Siding Condition:
  ( ) Good - Cosmetic update
  ( ) Fair - Some damage
  ( ) Poor - Significant damage
  ( ) None - New construction
- Timeline:
  ( ) ASAP/Emergency
  ( ) Within 1 month
  ( ) 1-3 months
  ( ) 3-6 months
  ( ) Planning ahead (6+ months)
- Budget Range:
  ( ) Under $5,000
  ( ) $5,000 - $10,000
  ( ) $10,000 - $20,000
  ( ) $20,000 - $50,000
  ( ) $50,000+
  ( ) Not sure - Need estimate
- How did you hear about us?
- Project Description / Additional Details (textarea)
- Photo Upload (optional) - for current siding condition
- Preferred Language (English/Spanish)
- Best time to contact
```

### 11. Footer
- Contact information
- Business hours
- Social media links
- License/Insurance info
- Quick links
- "Se Habla Español" badge

## Interactive Draggable Feature (KEY REQUIREMENT)

### Siding Material Showcase - Drag & Explore

A dedicated interactive section where users can **cursor-grab and drag/pull** elements. This is a signature UX feature of the site.

#### Implementation Options (Choose One or Combine):

**Option A: 3D Siding Sample Viewer**
- Large interactive 3D panels showing different siding materials
- User can click-and-drag to rotate the siding sample
- Drag horizontally to spin, vertically to tilt
- Shows texture, shadow, and depth realistically
- Material info appears on hover/release
- Uses: `@react-three/fiber` + `@react-three/drei` OR CSS 3D transforms with Framer Motion drag

**Option B: Draggable Before/After Comparison Slider**
- Full-width project comparison image
- User grabs the center divider handle and drags left/right
- Reveals before (old siding) vs after (new siding) transformation
- Smooth momentum-based dragging
- Multiple projects in a carousel, each with draggable slider
- Uses: Framer Motion `drag="x"` with constraints

**Option C: Interactive Siding Configurator (RECOMMENDED)**
- Virtual house/building facade
- Draggable siding swatches from a palette
- User drags and drops siding materials onto the house
- House preview updates in real-time
- Can drag to rearrange or swap materials
- Shows price estimate as materials are selected
- "Grab to try" tooltip on swatches
- Uses: Framer Motion `drag` + `Reorder` components

**Option D: Draggable Testimonial/Project Cards**
- Cards that user can grab and throw/flick
- Physics-based momentum (cards slide and slow down)
- Snap back to grid or carousel position
- Satisfying tactile feel
- Uses: Framer Motion drag with `dragElastic` and `dragMomentum`

#### Technical Requirements for Drag Interaction:
```tsx
// Core drag properties needed:
- drag={true} or drag="x" / drag="y"
- dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
- dragElastic={0.2}
- dragMomentum={true}
- whileDrag={{ scale: 1.05, cursor: "grabbing" }}
- cursor: "grab" on hover
- Visual feedback: shadow elevation, slight rotation on drag
- Accessibility: keyboard arrow key alternatives
```

#### Visual Indicators:
- **Grab cursor** on hover (`cursor: grab`)
- **Grabbing cursor** while dragging (`cursor: grabbing`)
- **Subtle pulse/glow** to indicate draggability
- **"Drag me" tooltip** or animated hand icon
- **Haptic-style feedback**: slight scale up when grabbed
- **Drop shadow** increases while dragging (elevation effect)

#### Mobile Considerations:
- Touch-and-drag support
- Larger hit targets
- Swipe gestures
- Prevent scroll hijacking (only drag when intentional)

---

## Animation Requirements

### Dynamic/Live Animations
- **Floating elements**: Tools, siding pieces floating in hero
- **Particle effects**: Subtle construction-themed particles
- **Scroll-triggered animations**: Elements animate in on scroll
- **Number counters**: Animate from 0 to target numbers
- **Chart animations**: Graphs draw themselves on scroll
- **Pulsing CTAs**: Subtle pulse effect on buttons
- **Gradient shifts**: Animated gradient backgrounds
- **Text reveals**: Staggered text animation
- **Image parallax**: Depth effect on scroll
- **Hover interactions**: Scale, glow, and transform effects

### Flashing/Attention Elements
- "Free Estimate" badge with subtle pulse
- Phone number with glow effect
- Limited time offer banners (if applicable)
- Form submission success animation
- Loading states with construction-themed spinners

---

## Premium Interactive Effects (4 SIGNATURE FEATURES)

These 4 advanced effects set this website apart from typical contractor sites. They create engagement, dwell time, and a premium feel while staying professional.

---

### Effect 1: "Revealed Layers" — Cursor-Tracked X-Ray Effect
**Location**: Services Section - Siding Cards

As the user's cursor moves across a siding service card, it acts like a flashlight revealing the hidden construction layers underneath. The surface shows the finished siding, but the cursor reveals what's beneath: insulation layer → house wrap → sheathing → framing studs.

**Why it works for construction**: Demonstrates expertise and transparency. Shows customers "we know what's behind the walls." Competitors show flat images; we show the full stack of professional installation.

**Implementation**:
```tsx
// Component: RevealedLayersCard.tsx
- shadcn Card as base container
- onMouseMove captures cursor position relative to card
- Framer Motion useMotionValue for smooth cursor tracking
- CSS mask-image with radial gradient positioned at cursor
- Layered divs:
  - Top layer: Beautiful finished siding photo
  - Reveal layer: Cross-section diagram showing:
    - Vinyl/Fiber cement siding
    - Furring strips
    - House wrap (Tyvek style)
    - Rigid foam insulation
    - OSB sheathing
    - Wood studs
    - Interior drywall
- Reveal radius: ~120px circle following cursor
- Subtle glow effect at reveal edge
- Labels fade in for each layer when revealed

// Pseudo-code structure:
const RevealedLayersCard = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    <Card onMouseMove={(e) => {
      mouseX.set(e.clientX - bounds.left);
      mouseY.set(e.clientY - bounds.top);
    }}>
      <div className="finished-layer">
        {/* Beautiful siding photo */}
      </div>
      <motion.div
        className="reveal-layer"
        style={{
          maskImage: `radial-gradient(circle 120px at ${mouseX}px ${mouseY}px, black, transparent)`
        }}
      >
        {/* Cross-section construction diagram */}
      </motion.div>
    </Card>
  );
};
```

**Visual Design**:
- Card size: Large (400x300px desktop, full-width mobile)
- Finished layer: High-quality siding photo
- Reveal layer: Clean technical illustration style (not messy)
- Colors: Blueprint blue tones for the cross-section
- Text labels: Small, clean sans-serif identifying each layer
- Hint text: "Hover to see our installation layers" with hand icon

**Mobile Adaptation**:
- Touch and hold to reveal (500ms press)
- Or toggle button: "Tap to see inside"
- Reveal follows finger position

---

### Effect 2: "Peel Back" — 3D Flip Cards with Depth Layers
**Location**: General Contracting Services Grid

On hover, service cards tilt in 3D toward the cursor (parallax tilt effect), and the content separates into stacked floating layers—icon floats forward, title sits middle, description behind, and a "ghost layer" appears at the back showing a simplified project diagram.

**Why it works for construction**: Implies depth of expertise. Shows there's more to each service than surface level. Creates premium interactive feel that basic contractor sites lack.

**Implementation**:
```tsx
// Component: PeelBackServiceCard.tsx
- Base: shadcn Card with perspective container
- Framer Motion useTransform for tilt calculation
- Cursor position determines tilt angle (max ±15deg)
- On hover, layers separate with translateZ:
  - Icon: translateZ(60px) - floats forward
  - Title: translateZ(40px) - mid-layer
  - Description: translateZ(20px) - slight lift
  - Ghost diagram: translateZ(-20px), opacity 0.15 - recedes

// Layer separation on hover:
const layers = {
  icon: { z: 60, scale: 1.1 },
  title: { z: 40, scale: 1.05 },
  description: { z: 20, scale: 1 },
  ghostDiagram: { z: -20, opacity: 0.15 }
};

// Tilt calculation:
const tiltX = useTransform(mouseY, [0, height], [15, -15]);
const tiltY = useTransform(mouseX, [0, width], [-15, 15]);

<motion.div style={{
  rotateX: tiltX,
  rotateY: tiltY,
  transformStyle: "preserve-3d"
}}>
```

**Visual Design**:
- Card size: 280x320px desktop
- Perspective: 1000px for subtle 3D
- Tilt range: -15deg to +15deg
- Layer gap on hover: Clearly visible depth separation
- Ghost diagram: Simple line art of relevant project (house outline, roof shape, room layout)
- Shadow: Dynamic shadow that shifts with tilt
- Transition: Smooth 0.3s ease-out

**Services to apply this to**:
- Kitchen Remodeling (ghost: kitchen floor plan)
- Bathroom Renovation (ghost: bathroom layout)
- Home Additions (ghost: house with extension)
- Roofing (ghost: roof cross-section)
- Basement Finishing (ghost: basement floor plan)
- Deck Construction (ghost: deck blueprint)

**Mobile Adaptation**:
- Tap to activate tilt effect (holds for 2s)
- Reduced tilt angle (±8deg)
- Or: Swipe across card to tilt

---

### Effect 3: "Cycling Proof" — Rotating Gradient Text with Typing Effect
**Location**: Hero Section Main Headline

The headline dynamically cycles through different value propositions with a typewriter effect. Gradient text (Construction Orange → Deep Blue) slowly shifts as it types. Creates movement and communicates breadth of services.

**Cycle sequence**:
```
"Indianapolis experts in..."
→ "vinyl siding installation"
→ "home renovations"
→ "commercial construction"
→ "quality craftsmanship"
→ "family-trusted service"
```

**Why it works for construction**: Shows full range of capabilities without cluttering the hero. Creates dwell time—visitors watch the cycle. Dynamic text feels modern vs. static competitor sites.

**Implementation**:
```tsx
// Component: CyclingHeadline.tsx
const phrases = [
  "vinyl siding installation",
  "home renovations",
  "commercial construction",
  "quality craftsmanship",
  "family-trusted service"
];

- Static part: "Indianapolis experts in..."
- Dynamic part: Cycles through phrases array
- Typing effect: Character-by-character with 50ms delay
- Delete effect: Faster deletion (30ms per char)
- Pause: 2.5s on complete phrase before deleting
- Gradient: Animated background-position shift
- Blinking cursor: Standard text cursor animation

// Animation sequence:
1. Type phrase character by character
2. Hold for 2.5 seconds
3. Delete character by character (faster)
4. Brief pause (300ms)
5. Type next phrase
6. Loop infinitely

// Gradient animation:
background: linear-gradient(90deg, #FF6B00, #1E3A5F, #FF6B00);
background-size: 200% 100%;
animation: gradientShift 3s ease infinite;
-webkit-background-clip: text;
color: transparent;

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

**Visual Design**:
- Font: Bold, large (48px desktop, 32px mobile)
- Static text: Standard dark color (#1A1A1A)
- Dynamic text: Gradient (orange to blue)
- Cursor: Blinking orange pipe character
- Container: Prevent layout shift with min-height

**Mobile Adaptation**:
- Smaller font size (32px → 28px on 320px)
- Shorter phrases if needed
- Same timing, works well on mobile

---

### Effect 4: "Magnetic CTA + Ripple Wake" — The Button That Draws You In
**Location**: Hero Section "Get Free Quote" Button + All Primary CTAs

The main CTA button has magnetic pull. When cursor approaches within 150px, the button subtly shifts toward it. The border has a rotating gradient. On hover, subtle scale up. Behind the hero section, cursor movement leaves a trailing ripple effect like dragging through water.

**Why it works for construction**: Creates subconscious pull toward conversion. The ripple effect makes the entire hero feel alive and premium. Competitors have dead static buttons.

**Implementation**:
```tsx
// Component: MagneticButton.tsx
- Track cursor position globally in hero section
- Calculate distance from button center
- When within 150px radius, button translates toward cursor
- Maximum translation: 15px in any direction
- Smooth spring animation for natural feel

const MagneticButton = ({ children }) => {
  const buttonRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    const button = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = button.left + button.width / 2;
    const buttonCenterY = button.top + button.height / 2;

    const distanceX = e.clientX - buttonCenterX;
    const distanceY = e.clientY - buttonCenterY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < 150) {
      const pull = (150 - distance) / 150; // 0 to 1
      x.set(distanceX * pull * 0.15);
      y.set(distanceY * pull * 0.15);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <motion.button
      ref={buttonRef}
      style={{ x, y }}
      whileHover={{ scale: 1.05 }}
      className="magnetic-cta"
    >
      {children}
    </motion.button>
  );
};

// Rotating gradient border:
.magnetic-cta {
  background: white;
  position: relative;
  z-index: 1;
}
.magnetic-cta::before {
  content: '';
  position: absolute;
  inset: -3px;
  background: conic-gradient(from var(--angle), #FF6B00, #1E3A5F, #2D5A27, #FF6B00);
  border-radius: inherit;
  z-index: -1;
  animation: rotateBorder 3s linear infinite;
}
@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}
@keyframes rotateBorder {
  to { --angle: 360deg; }
}

// Ripple Wake Effect (Hero background):
// Canvas layer behind hero content
// On mousemove, spawn fading circles at cursor position
// Circles expand and fade over 1s
// Color: Subtle orange/blue at 0.1 opacity
// Max 10 ripples active at once (performance)
```

**Visual Design**:
- Button: White background, rotating gradient border
- Size: Large and prominent (padding 16px 32px)
- Text: Bold, dark
- Hover: Scale 1.05, gradient rotation speeds up
- Magnetic pull: Subtle but noticeable
- Ripples: Very subtle (0.08 opacity), construction orange tint
- Ripple size: Start 0px, expand to 100px, then fade

**Mobile Adaptation**:
- Disable magnetic effect (no hover on touch)
- Keep rotating gradient border
- Ripples: Trigger on tap with single ripple burst
- Button stays full-width and centered

---

### Effect 5: "Data Flow" — Cascading Bits Background
**Location**: Full-page ambient background layer (behind all sections)

Subtle streams of data bits (0s, 1s, construction icons, measurement numbers) cascade down the page like digital rain. The flow follows scroll direction—scrolling down accelerates the cascade, scrolling up reverses it. Creates a modern "tech-forward contractor" feel while staying subtle.

**Why it works for construction**: Positions the company as modern and tech-savvy. Shows precision and data-driven approach. Creates ambient movement that makes the whole site feel alive without distracting from content.

**Visual Concept**:
- Multiple vertical streams across the page width
- Mix of elements flowing down:
  - Binary: `0` and `1` characters
  - Measurements: `12"`, `8ft`, `24"`, `16'`
  - Construction symbols: `⌂` (house), `▢` (square), `┃` (stud)
  - Small numbers: project counts, dimensions
- Different speeds per stream (parallax depth)
- Fade in at top, fade out at bottom
- Very subtle opacity (0.03 - 0.08)
- Construction orange tint on some streams

**Implementation**:
```tsx
// Component: DataFlowBackground.tsx
// Renders behind all page content as fixed/absolute layer

interface DataStream {
  x: number;           // horizontal position (%)
  speed: number;       // base fall speed
  characters: string[];// what flows down this stream
  opacity: number;     // stream opacity (0.03-0.08)
  fontSize: number;    // character size
  color: string;       // tint color
}

const streams: DataStream[] = [
  { x: 5, speed: 30, characters: ['0', '1'], opacity: 0.04, fontSize: 14, color: '#FF6B00' },
  { x: 15, speed: 45, characters: ['12"', '8ft', '24"'], opacity: 0.05, fontSize: 12, color: '#1E3A5F' },
  { x: 25, speed: 35, characters: ['0', '1', '0', '1'], opacity: 0.03, fontSize: 16, color: '#4A5568' },
  // ... 10-15 streams across page width
];

// Canvas-based rendering for performance:
const DataFlowBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollY = useScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      streams.forEach(stream => {
        // Calculate positions based on time + scroll
        const scrollInfluence = scrollY.get() * 0.5;

        stream.characters.forEach((char, i) => {
          const y = ((Date.now() * stream.speed / 1000) + (i * 50) + scrollInfluence) % canvas.height;

          ctx.font = `${stream.fontSize}px monospace`;
          ctx.fillStyle = stream.color;
          ctx.globalAlpha = stream.opacity;
          ctx.fillText(char, stream.x * canvas.width / 100, y);
        });
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

// Alternative: CSS-only version with shadcn styling
// Multiple absolutely positioned columns with CSS animations
.data-stream {
  position: fixed;
  top: -100px;
  font-family: 'Fira Code', monospace;
  font-size: 14px;
  opacity: 0.04;
  animation: dataFall linear infinite;
  pointer-events: none;
  z-index: 0;
  white-space: pre;
  line-height: 1.5;
}

@keyframes dataFall {
  from { transform: translateY(-100%); }
  to { transform: translateY(100vh); }
}

// Stream content (repeating pattern):
.data-stream::before {
  content: "0\A1\A12\"\A0\A8ft\A1\A⌂\A0\A24\"\A1\A0\A16'\A1";
  white-space: pre;
}
```

**Stream Configuration**:
```tsx
const streamConfig = {
  count: 12,                    // Number of vertical streams
  minSpeed: 20,                 // Slowest stream (seconds to traverse)
  maxSpeed: 60,                 // Fastest stream
  minOpacity: 0.02,             // Barely visible
  maxOpacity: 0.06,             // Still subtle
  characterSets: {
    binary: ['0', '1'],
    measurements: ['12"', '8ft', '24"', '16\'', '4x8', '2x4', '½"'],
    symbols: ['⌂', '▢', '│', '─', '┌', '└', '■'],
    numbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9']
  },
  colors: {
    primary: '#FF6B00',         // Construction orange (30%)
    secondary: '#1E3A5F',       // Deep blue (30%)
    neutral: '#9CA3AF'          // Gray (40%)
  }
};
```

**Scroll Integration**:
```tsx
// Hook scroll position to stream speed
const { scrollY, scrollYProgress } = useScroll();

// Speed multiplier based on scroll velocity
const scrollVelocity = useVelocity(scrollY);
const speedMultiplier = useTransform(
  scrollVelocity,
  [-1000, 0, 1000],
  [0.5, 1, 2]  // Slow down, normal, speed up
);

// Direction based on scroll direction
const direction = useTransform(
  scrollVelocity,
  [-100, 0, 100],
  [-1, 1, 1]  // Reverse when scrolling up
);
```

**Visual Hierarchy**:
- Streams are BEHIND all content (z-index: 0)
- Content sections have solid/semi-solid backgrounds
- Streams visible in gaps between sections
- More visible in hero, fades in denser content areas

**Section Opacity Modulation**:
```tsx
// Reduce stream visibility behind text-heavy sections
const sectionOverrides = {
  hero: 1.0,           // Full visibility
  about: 0.7,          // Slightly reduced
  services: 0.5,       // Half visibility
  testimonials: 0.3,   // Very subtle
  form: 0.2            // Almost invisible (don't distract)
};
```

**Performance Optimizations**:
- Canvas rendering (not DOM elements)
- RequestAnimationFrame loop
- Throttle scroll listener
- Reduce stream count on mobile (6 instead of 12)
- Pause when tab not visible
- GPU acceleration with `will-change: transform`

**Mobile Adaptation**:
- Fewer streams (6 max)
- Slower animation (less CPU)
- Lower opacity (0.02-0.04)
- Consider disabling on low-end devices
- Touch scroll influences speed (same as desktop)

**shadcn Integration**:
```tsx
// Wrap in shadcn-styled container
import { cn } from "@/lib/utils";

<div className={cn(
  "fixed inset-0 overflow-hidden pointer-events-none",
  "bg-gradient-to-b from-transparent via-transparent to-white/50"
)}>
  <DataFlowCanvas />
</div>

// Use shadcn color variables
const colors = {
  primary: 'hsl(var(--primary))',      // From shadcn theme
  secondary: 'hsl(var(--secondary))',
  muted: 'hsl(var(--muted-foreground))'
};
```

---

## Effect Implementation Priority

Build these effects in this order:
1. **Cycling Headline** (Hero) - Highest impact, simplest to implement
2. **Magnetic CTA** (Hero) - Completes hero section premium feel
3. **Data Flow Background** (Global) - Ambient life to entire site
4. **Peel Back Cards** (Services) - Adds depth to services section
5. **Revealed Layers** (Siding) - Most complex, signature differentiator

## Shared Dependencies for Effects
```json
{
  "framer-motion": "^10.x",  // Core animation library
  "use-gesture": "^10.x"     // Optional: Enhanced gesture handling
}
```

## Performance Considerations
- Throttle mousemove events (16ms = 60fps)
- Use CSS transforms only (GPU accelerated)
- Canvas for ripples (not DOM elements)
- Disable/simplify effects on mobile if laggy
- Test on low-end devices
- Use `will-change: transform` sparingly

---

## Color Palette

### IMPORTANT: LIGHT MODE ONLY
**NO DARK MODE** - This is a professional construction business website. All information must be clearly visible and easily readable. Light backgrounds with high-contrast text ensure maximum legibility for all users, especially those viewing on job sites or in bright conditions.

### Primary Colors
- **Construction Orange**: #FF6B00 (energy, construction)
- **Deep Blue**: #1E3A5F (trust, professionalism)
- **Forest Green**: #2D5A27 (growth, eco-friendly)

### Background Colors (LIGHT THEME)
- **Primary Background**: #FFFFFF (pure white - maximum clarity)
- **Secondary Background**: #F8FAFC (soft gray-white for sections)
- **Cream Accent**: #FFF8E7 (warmth, testimonials section)

### Text Colors (HIGH CONTRAST)
- **Primary Text**: #1A1A1A (near-black for maximum readability)
- **Secondary Text**: #4A5568 (dark gray for subtitles)
- **Muted Text**: #6B7280 (for captions, fine print)

### Secondary Colors
- **Warm Brown**: #8B4513 (wood, earth)
- **Steel Gray**: #4A5568 (metal, strength)

### Accent Colors
- **Gold**: #D4AF37 (quality, premium)
- **Red accent**: #DC2626 (Hispanic heritage nod)

## Typography

- **Headings**: Bold, modern sans-serif (Inter, Montserrat)
- **Body**: Clean, readable (Inter, Open Sans)
- **Accent**: Optional decorative for Spanish phrases

## Mobile-First Requirements (CRITICAL)

### Responsive Breakpoints
- **Mobile Small**: 320px (iPhone SE, older devices) - MUST TEST
- **Mobile**: 375px (iPhone standard)
- **Mobile Large**: 428px (iPhone Pro Max)
- **Tablet**: 768px (iPad)
- **Desktop**: 1024px+
- **Large Desktop**: 1440px+

### Mobile-Specific Requirements
- Touch targets minimum 44x44px
- Hamburger menu for navigation
- Stacked layouts (no side-by-side on mobile)
- Simplified animations (reduce motion for performance)
- Thumb-friendly button placement
- Full-width CTAs on mobile
- Readable font sizes (minimum 16px body text)
- No horizontal scrolling
- Draggable features must work with touch/swipe

### Lowest Screen Testing (320px)
- All content must be visible and readable
- No text overflow or cut-off
- Images scale properly
- Forms remain usable
- Navigation accessible
- Buttons not overlapping

---

## Testing Strategy (EVERY 3 PHASES)

### Smoke Testing Checkpoints
After every 3 development phases, run complete smoke tests:

**Phase Gate Testing:**
- Phase 1-3: Hero, About, Services → SMOKE TEST
- Phase 4-6: ROI, Configurator, Portfolio → SMOKE TEST
- Phase 7-9: Testimonials, Why Us, Service Area → SMOKE TEST
- Phase 10-11: Contact Form, Footer → FINAL SMOKE TEST

### Smoke Test Checklist
```
□ Site loads without errors (check console)
□ All sections render correctly
□ Navigation works (scroll to sections)
□ Animations trigger properly
□ No layout breaks
□ Images load (or show placeholders)
□ Mobile view works (320px - 428px)
□ Tablet view works (768px)
□ Desktop view works (1024px+)
□ Interactive elements respond to clicks/taps
□ Draggable features work on desktop AND mobile
□ Form fields are functional
□ No console errors or warnings
```

### Regression/Back Testing
After each smoke test, verify previous sections still work:
```
□ Previously completed sections unchanged
□ No style regressions
□ Animations still perform at 60fps
□ Mobile responsiveness maintained
□ No new console errors
□ Cross-browser check (Chrome, Firefox, Safari)
```

### Testing Commands
```bash
# Run development server
bun dev

# Test at specific viewport (use browser devtools)
# Chrome: Ctrl+Shift+M (toggle device toolbar)
# Set to 320px width for minimum screen test

# Build and test production
bun run build && bun start

# Lighthouse audit
# Chrome DevTools → Lighthouse → Generate report
```

---

## Performance Requirements

- Lighthouse score: 90+
- First Contentful Paint: < 1.5s
- Lazy loading for images
- Optimized animations (60fps)
- Mobile-first responsive design
- Test on 3G throttled connection

## SEO Considerations

- Meta tags for Indianapolis siding services
- Schema markup for local business
- Keywords: Indianapolis siding, vinyl siding Indiana, Hispanic construction company, family-owned contractor

## File Structure

```
/app
  /layout.tsx
  /page.tsx
  /globals.css
/components
  /ui (shadcn components)
  /sections
    /Hero.tsx
    /About.tsx
    /Services.tsx
    /ROICalculator.tsx
    /SidingConfigurator.tsx    <- DRAGGABLE INTERACTIVE SECTION
    /Portfolio.tsx
    /Testimonials.tsx
    /WhyChooseUs.tsx
    /ServiceArea.tsx
    /ContactForm.tsx
    /Footer.tsx
  /shared
    /AnimatedCounter.tsx
    /ScrollReveal.tsx
    /ParallaxImage.tsx
    /ROIChart.tsx
    /DraggableCard.tsx         <- Reusable drag component
    /BeforeAfterSlider.tsx     <- Draggable comparison slider
    /DraggableSwatch.tsx       <- Material swatch drag-drop
  /effects                     <- PREMIUM INTERACTIVE EFFECTS
    /RevealedLayersCard.tsx    <- X-ray cursor effect (siding layers)
    /PeelBackServiceCard.tsx   <- 3D tilt cards with depth
    /CyclingHeadline.tsx       <- Typewriter gradient text
    /MagneticButton.tsx        <- Magnetic CTA with rotating border
    /RippleCanvas.tsx          <- Background ripple wake effect
    /DataFlowBackground.tsx    <- Cascading bits/data streams
/lib
  /utils.ts
  /animations.ts
  /validations.ts
/public
  /images
  /icons
```

## Development Commands

```bash
# Install dependencies
bun install

# Run development server
bun dev

# Build for production
bun run build

# Start production server
bun start

# Add shadcn components
bunx shadcn@latest add [component-name]
```

## Key Dependencies

```json
{
  "dependencies": {
    "next": "^14.x",
    "react": "^18.x",
    "react-dom": "^18.x",
    "framer-motion": "^10.x",
    "recharts": "^2.x",
    "react-hook-form": "^7.x",
    "zod": "^3.x",
    "@hookform/resolvers": "^3.x",
    "lucide-react": "^0.x",
    "class-variance-authority": "^0.x",
    "clsx": "^2.x",
    "tailwind-merge": "^2.x"
  }
}
```

## Notes for Development

1. **Bilingual Support**: Consider Spanish translations for key sections
2. **Accessibility**: Ensure WCAG 2.1 AA compliance
3. **Mobile**: Touch-friendly interactions, simplified animations on mobile
4. **Forms**: Server-side validation, spam protection (honeypot or reCAPTCHA)
5. **Images**: Use Next.js Image component with proper sizing
6. **Analytics**: Placeholder for Google Analytics / Meta Pixel

## Brand Voice

- **Professional yet warm**: Expertise with approachability
- **Proudly rooted**: Jalisco heritage is a badge of honor, not a footnote
- **Family-oriented**: Every interaction reflects family values
- **Generational wisdom**: Speak with the confidence of inherited knowledge
- **Humble but confident**: Let the work speak, but don't shy from the legacy
- **Community-focused**: Indianapolis is home now, treat it that way
- **Bilingual-friendly**: Spanish phrases add authenticity (with translations)
- **Story-driven**: The journey from Jalisco to Indy IS the differentiator

## Sample Taglines

### Primary Taglines
- "From Jalisco to Indianapolis — Generations of Honest Work"
- "Rooted in Jalisco. Built for Indianapolis."
- "Two Generations. One Legacy. Your Home."

### Heritage-Focused
- "De Jalisco a Indianapolis — Trabajo Honesto" (From Jalisco to Indianapolis — Honest Work)
- "The Values of Jalisco, The Quality of Indianapolis"
- "Generaciones de Excelencia" (Generations of Excellence)

### Business-Focused
- "Family Values. Professional Results."
- "You're Not Hiring a Contractor — You're Hiring a Legacy"
- "The Same Hands That Built Jalisco, Building Indianapolis"

### Siding Specialty
- "Indianapolis' Siding Experts — Two Generations Strong"
- "Vinyl Siding Masters Since [Year]"
- "Where Old-World Craftsmanship Meets Modern Construction"
