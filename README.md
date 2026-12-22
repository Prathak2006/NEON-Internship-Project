# NEON — Global Trade & Logistics Website

## Project Overview

NEON is a responsive corporate homepage developed for an international import, export, sourcing, and logistics business.

The website showcases trade services, product categories, procurement capabilities, supply chain operations, and global business connectivity. It focuses on responsive design, reusable components, maintainable code, and a professional user experience.

## Live Demo

[View Live Website](https://neon-corporate-export-import-websit.vercel.app/)

## Technology Stack

- React.js
- JavaScript (JSX)
- Vite
- Tailwind CSS v4
- Material UI & Icons
- Motion
- ESLint

## Key Features

- Responsive sticky navbar with smooth scrolling.
- Automatic hero slider with typewriter animation.
- Interactive services showcase and product carousel.
- Eight-step supply chain and six-step trade process timelines.
- Trade Enquiry and Business Enquiry forms with native HTML5 validation.
- General, Quote, and Partnership enquiry options.
- Reusable UI components and centralized styling.
- Scroll animations, hover effects, and touch-friendly interactions.
- Image lazy loading and reduced-motion support.

## Project Structure

```text
Neon/
├── public/
│   ├── airCargo.jpg
│   ├── favicon.svg
│   └── supplyChain.png
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Component Architecture

- **common/** — Reusable buttons, containers, headings, forms, animations, and styling utilities.
- **layout/** — Navbar and Footer components.
- **sections/** — Individual homepage sections.
- **App.jsx** — Combines all homepage components.
- **index.css** — Global styles and design tokens.
- **main.jsx** — React application entry point.

## Form Validation

Both enquiry forms use native HTML5 validation, including required fields, email validation, phone number patterns, and input length restrictions.

After successful validation, form data is logged to the browser console and a confirmation message is displayed.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Prathak2006/Neon-Corporate-Export-Import-Website/
```


### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```



## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |

## Code Quality

According to the latest technical review:

- ESLint: Passed with zero errors and warnings.
- Production build: Passed with a bundle size warning.
- Reusable components and shared styling implemented.

## Deployment

The project is deployed on Vercel as a static frontend application.

## Current Limitations

- Backend, database, and email integration are not implemented.
- Some footer links and contact details are placeholders.
- External images require an internet connection.

## Future Enhancements

- Backend integration for enquiry forms.
- Image and bundle size optimization.
- Improved SEO and accessibility.
- Actual company details and verified testimonials.

## Developer

**Prathak Soni**

Developed as an internship assignment
