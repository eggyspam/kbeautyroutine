# K-Beauty Skincare Quiz App Design Guidelines

## Design Approach: Reference-Based (K-Beauty/Beauty Industry)
Drawing inspiration from skincare and beauty apps like Sephora, Glossier, and Korean beauty platforms, focusing on clean aesthetics, soft colors, and wellness-focused design.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 340 25% 65% (soft rose)
- Secondary: 20 15% 95% (warm cream)
- Accent: 160 20% 75% (sage green)
- Background: 0 0% 99% (pure white)

**Dark Mode:**
- Primary: 340 20% 45% (muted rose)
- Secondary: 20 10% 15% (dark warm)
- Accent: 160 15% 55% (muted sage)
- Background: 0 0% 8% (deep charcoal)

### Typography
- Primary: Inter (clean, modern)
- Secondary: Poppins (friendly headings)
- Body text: 16px, headings scale from 18px to 32px

### Layout System
Consistent spacing using Tailwind units: 2, 4, 6, 8, 12, 16
- Cards: p-6, rounded-xl
- Sections: py-12, px-4
- Component spacing: gap-4 to gap-8

### Component Library

**Quiz Interface:**
- Progress bar with soft gradient fill
- Question cards with gentle shadows (shadow-lg)
- Radio buttons styled as soft rounded selections
- Smooth slide transitions between questions

**Kanban Board:**
- Three columns: "Morning Routine", "Evening Routine", "Weekly/Bi-weekly"
- Draggable cards with product images, names, and brief descriptions
- Drag indicators with subtle animations
- Drop zones with gentle highlight states

**Core Components:**
- Rounded buttons with soft shadows
- Gentle card elevations
- Minimal icons from Heroicons
- Soft input fields with focus rings

### Visual Treatment
**Gradients:** Subtle rose-to-cream gradients in hero sections and card backgrounds
**Background:** Clean white/dark with occasional soft color blocks
**Contrast:** Gentle hierarchy using color saturation rather than stark contrasts

## Images
- **Hero Image:** Large lifestyle image of serene skincare routine setup (bathroom counter with products)
- **Step Icons:** Minimal line-art icons for each of the 10 skincare steps
- **Product Placeholders:** Clean product bottle mockups for kanban cards
- **Quiz Illustrations:** Soft, minimalist skin condition graphics

## Key Features
- Single-page quiz flow with smooth transitions
- Kanban board with intuitive drag-drop (react-beautiful-dnd)
- Product recommendation cards with save/favorite functionality
- Progress saving and routine export options
- Mobile-first responsive design with touch-friendly interactions

The overall aesthetic should feel spa-like, trustworthy, and aligned with Korean beauty philosophy of gentle, methodical skincare.