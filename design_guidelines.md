# Design Guidelines: Tool Room Manufacturing Website

## Design Approach

**Selected Approach:** Hybrid - Design System Foundation with Industrial B2B References

**Rationale:** Manufacturing/industrial B2B sites prioritize credibility, expertise demonstration, and information clarity. Drawing inspiration from professional industrial websites (Siemens, GE Industrial, Bosch) combined with Material Design principles for clean, hierarchical layouts.

**Core Principles:**
- Professional authority and trust
- Information clarity and scanability
- Visual proof of capabilities through imagery
- Minimal distractions, maximum impact

---

## Typography System

**Font Families:**
- Headings: Inter or Roboto (700, 600, 500) - strong, professional
- Body: Inter or Roboto (400, 300) - highly readable
- Accent/Stats: Roboto Mono (500) - technical precision feel

**Hierarchy:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Titles: text-3xl md:text-4xl, font-semibold
- Subsection Titles: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl font-semibold
- Body Text: text-base md:text-lg
- Small Text: text-sm

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Micro spacing: gap-4, p-4
- Component spacing: p-6, gap-6, p-8
- Section padding: py-16 md:py-20 lg:py-24
- Large spacing: py-20, py-24

**Container Strategy:**
- Page containers: max-w-7xl mx-auto px-6 md:px-8
- Content sections: max-w-6xl
- Text-heavy content: max-w-4xl

---

## Component Library

### Navigation
- Sticky header with company logo left, navigation links right
- Primary navigation: Home, About, Products, Solutions, Services, Gallery, Contact
- Desktop: Horizontal menu with hover states
- Mobile: Hamburger menu with slide-in panel
- CTA button: "Request Quote" or "Get in Touch" prominently placed

### Hero Section (Homepage)
**Layout:** Full-width with large industrial machinery/facility image
- Image: High-quality tool room/manufacturing floor photo showing precision equipment
- Overlay: Subtle gradient for text readability
- Content: Company tagline, 2-3 line description, dual CTAs with backdrop-blur backgrounds
- Height: min-h-[600px] md:min-h-[700px]
- Include trust indicators below hero: "25+ Years Experience | ISO Certified | 500+ Projects"

### Industries We Serve (Homepage)
**Layout:** 2-column grid (md:grid-cols-2 lg:grid-cols-4)
- Icon-based cards with industry name
- Industries: Automotive, Aerospace, Medical Devices, Electronics, Defense, Energy, etc.
- Minimal design: Icon + industry name + brief descriptor

### Product/Solutions/Services Cards
**Layout:** Grid-based (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Card structure: Image placeholder + title + brief description + "Learn More" link
- No prices displayed
- Hover effect: Subtle elevation increase
- Consistent image aspect ratio: aspect-[16/9]

### Gallery/Portfolio
**Layout:** Masonry-style or grid layout (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Project images with overlay titles on hover
- Lightbox functionality for full-size viewing
- Categories filter: By industry or product type
- Professional photography of completed projects, precision parts, facility

### About Us Page
**Structure:**
- Company story section: 2-column layout (text + founding image)
- Capabilities section: Grid of key capabilities with icons
- Certifications/Awards: Horizontal badge display
- Team section (optional): Leadership grid with photos

### Contact Section
**Layout:** 2-column (md:grid-cols-2)
- Left: Contact form (Name, Email, Phone, Company, Message, Category dropdown)
- Right: Contact details (Address, Phone, Email, Business Hours), embedded map placeholder
- Form validation and success states

### Footer
**Structure:** Multi-column footer (grid-cols-1 md:grid-cols-4)
- Column 1: Company logo + brief tagline
- Column 2: Quick Links (All main pages)
- Column 3: Services/Products links
- Column 4: Contact info + social media icons
- Bottom bar: Copyright + Privacy/Terms links

---

## Images

**Required Images:**

1. **Hero Image:** High-resolution tool room manufacturing floor photo showing precision CNC machines, clean industrial environment. Should convey expertise and modern facilities.

2. **About Us:** Company facility exterior or team working on precision equipment

3. **Products/Solutions/Services:** Product category images - precision tools, machined parts, industrial equipment

4. **Gallery:** 12-16 portfolio images showing completed projects, precision components, manufacturing processes, quality control

5. **Industries Icons:** Use Font Awesome or Material Icons for industry representations

**Image Treatment:**
- Professional photography style
- High contrast, well-lit industrial photography
- Consistent aspect ratios across similar components
- Subtle overlays on hero/section backgrounds for text readability

---

## Icons
**Library:** Font Awesome 6 (via CDN)
- Use for: Industries, capabilities, contact info, social media, feature highlights
- Style: Solid icons for primary elements, regular for secondary

---

## Accessibility
- Form labels and ARIA attributes on all inputs
- Keyboard navigation support throughout
- Focus states: ring-2 ring-offset-2 on interactive elements
- Alt text for all images
- Minimum contrast ratios maintained

---

## Page-Specific Layouts

**Homepage Flow:**
1. Hero with large image + CTAs
2. Industries We Serve (4-column grid)
3. Featured Products/Solutions (3-column cards)
4. Capabilities Overview (2-column with icons)
5. Portfolio Preview (4 featured projects)
6. CTA Section (Request Quote)
7. Footer

**Products/Solutions/Services Pages:**
- Page header with title + description
- Filter/category navigation
- Grid of cards (3-column)
- Each card: image + title + description

**Gallery:**
- Masonry grid or uniform grid
- Category filters at top
- Modal lightbox for image viewing

This design creates a professional, trustworthy industrial website that showcases expertise while maintaining excellent usability and modern aesthetics.