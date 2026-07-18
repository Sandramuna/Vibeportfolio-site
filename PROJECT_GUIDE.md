# Project Guide

## Overview
This project is a lightweight, responsive personal portfolio website for Sandra Munachi. The goal is to present who she is, what she does, her skills, experience, and work in a clean and professional way while subtly encouraging visitors to reach out for collaboration.

## Product Goals
- Introduce Sandra immediately and clearly.
- Build trust through a clean, minimal, and professional experience.
- Encourage potential clients, recruiters, and companies to contact her.
- Keep the site simple, fast, accessible, and easy to maintain.

## Design Direction
The visual approach is intentionally minimal and polished, inspired by the clarity and restraint of modern product companies.

### Style Principles
- Minimal and clean
- Fast and lightweight
- Professional and calm
- High readability and strong typography
- Lots of whitespace
- Responsive and accessible
- Avoid clutter, excessive animation, and unnecessary decoration

### Visual Language
- Background: white
- Text: black
- Accent: bold blue
- Typography: Switzer for body text and UI, Khand used sparingly for emphasis
- Layout: generous spacing, clear hierarchy, and simple grid-based structure

## Tech Stack
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Framer Motion (only for subtle motion)
- Lucide React for icons

## Folder Structure
- src/components: reusable UI components
- src/pages: page-level components for Home, About, and Projects
- src/layouts: shared layout wrappers
- src/data: reusable content and placeholder data
- src/styles: global styles and Tailwind entry points
- src/assets: local assets such as images or icons
- public: static files such as favicon

## Architecture Decisions
- The site is built as a small multi-page React app rather than a larger framework-based app to keep it beginner-friendly and easy to extend.
- Routing is handled with React Router so the portfolio can grow later into additional pages without a rewrite.
- Tailwind CSS is used for styling to keep the design system simple and fast to adjust.
- Reusable components are preferred over one-off markup to reduce duplication.
- Placeholder content is used throughout so the structure is ready for real future content.

## Page Structure
### Home
- Hero section
- Featured projects preview
- Skills section
- Services section
- CTA section

### About
- Biography placeholder
- Journey placeholder
- Experience placeholder
- Skills placeholder
- Values placeholder
- Interests placeholder

### Projects
- Project cards with placeholder data
- GitHub and Live Demo links
- CTA encouraging further contact

## Navigation and UX Decisions
- A simple navigation bar with Home, About, Projects, and a contact-style CTA is used.
- The layout is mobile-first and responsive.
- Navigation is sticky for convenience.
- Buttons and links are designed to feel clear and understated rather than flashy.

## Accessibility and SEO Notes
- Semantic HTML structure is used throughout.
- Visible focus states are included for keyboard navigation.
- Colors are chosen with strong contrast for readability.
- SEO metadata is supported via title and description updates per page.
- A favicon is included for a more complete browser experience.

## Content Strategy
- Placeholder content is intentionally used everywhere to avoid inventing real personal details, achievements, or projects.
- The tone is calm and professional, with trust-building copy rather than exaggerated marketing language.

## Future Scalability
The structure is intentionally simple so it can later support:
- a contact form
- blog content
- testimonials
- a dedicated services page
- dark mode
- CMS-driven content

## Maintenance Notes
- Keep components small and reusable.
- Prefer editing content in src/data/content.js for repeated text and sections.
- Add new pages by creating a new component in src/pages and a route in src/App.jsx.
- Keep animations minimal and only use them when they meaningfully improve the experience.

## Local Development
Run the project locally with:
- npm install
- npm run dev

If npm scripts are blocked by PowerShell execution policy on Windows, run the commands from Command Prompt or temporarily bypass the policy in the current shell.
