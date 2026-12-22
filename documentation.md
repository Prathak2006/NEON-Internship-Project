**Project name:** NEON — Neon – Corporate Export & Import Website 

**Type:** Frontend Single-Page Application (SPA)

**Technology stack:** React 19, Vite 8, Tailwind CSS v4, Material UI 9 and Motion v15

# Table of Contents

**1. Project Overview**

**2. Project Folder Structure**

**3. Component-wise Explanation**

> 3.1 Entry & Root Files
>
> 3.2 Common Components (src/components/common/)
>
> 3.3 Layout Components (src/components/layout/)

**4. Theme and Styling System**

**5. Animation System**

**6. Important Functionalities (Step-by-Step)**

**7. React and JavaScript Concepts Used**

**8. Project Execution Flow**

**9. Project Limitations and Future Improvements**

# 1. Project Overview

## Introduction and Objective

NEON is a responsive, single-page corporate website for an international import, export, sourcing and logistics business. It presents the company’s trade services, product portfolio, procurement network, documentation and compliance processes, supply chain, global connectivity and enquiry forms in a clear, modern and trustworthy interface.

## Purpose of the Website

- Showcase international trade and logistics services, including sea, air and land freight, warehousing and customs clearance.

- Help potential buyers, suppliers and partners explore products and understand the trade process step by step.

- Collect business enquiries through two frontend flows: a quick Trade Enquiry form in the Hero section and a Business Enquiry section with General, Quote and Partnership forms.

## Key Features and Functionality

- **Responsive sticky navbar:** Provides smooth scrolling to page sections and an animated mobile menu.

- **Automatic hero slider:** Displays four slides with smooth fading transitions, typing animation, a blinking cursor, previous/next buttons and indicator dots.

- **Quick Trade Enquiry form:** Uses Material UI TextField and Button components with reusable selection buttons, HTML5 input validation and a confirmation message.

- **Scroll-based services showcase:** Uses IntersectionObserver to change the sticky visual on desktop and displays full-height stacked sticky cards on mobile and tablet.

- **Product carousel:** Automatically scrolls and loops through products, calculates card width dynamically, supports manual arrows and pauses on hover, touch or keyboard focus. It respects reduced-motion preferences.

- **Interactive trade process timeline:** Uses IntersectionObserver to highlight the active step. Steps are clickable and keyboard-accessible. Progress uses scaleY on mobile and width on desktop, and resets on desktop after leaving the section.

- **Dynamic Business Enquiry forms:** General, Quote and Partnership forms share the same CSS grid cell (col-start-1 and row-start-1), so switching does not change the layout. Hidden forms use inert and aria-hidden for accessibility.

- **Scroll-reveal animations:** Uses motion/react and MotionConfig with reducedMotion set to user.

- **Centralized design system:** Brand colors, typography, radii and shadows are defined through Tailwind v4 @theme in src/index.css. Shared Material UI sx styles are in src/components/common/muiStyles.js.

## Technologies Used and Why They Were Selected

| **Technology**                            | **Version**         | **Purpose**            | **Why selected**                                                                    |
|-------------------------------------------|---------------------|------------------------|-------------------------------------------------------------------------------------|
| React                                     | ^19.3.1             | UI components          | Reusable components, clear state updates and a strong ecosystem.                    |
| React DOM                                 | ^19.3.1             | DOM rendering          | Connects React to the browser DOM through createRoot.                               |
| Vite                                      | ^8.4.3              | Development and builds | Fast development, instant hot updates (HMR), ESM builds and simple configuration.   |
| Tailwind CSS                              | ^4.3.5              | Responsive styling     | Quick utility-based styling, no runtime CSS overhead and CSS-first theme tokens.    |
| @tailwindcss/vite                         | ^4.3.5              | Vite integration       | Official Tailwind v4 plugin; no separate Tailwind or PostCSS config is needed.      |
| Material UI (@mui/material)               | ^9.6.0              | Form controls          | Accessible TextField and Button components with floating labels and ripple effects. |
| MUI Icons (@mui/icons-material)           | ^9.6.0              | Vector icons           | Consistent outlined and rounded icons; unused icons are removed by tree-shaking.    |
| Emotion (@emotion/react, @emotion/styled) | ^11.14.0 / ^11.14.1 | CSS-in-JS styling      | Required by Material UI for its sx styles.                                          |
| Motion (motion)                           | ^15.0.3             | Animations             | GPU-accelerated reveals, staggered entrances, AnimatePresence and MotionConfig.     |
| ESLint                                    | ^10.17.0            | Code quality           | Detects unused variables, hook mistakes and Fast Refresh issues.                    |

# 2. Project Folder Structure

The folder tree below shows the project hierarchy and the location of every file.

> Neon/  
> ├── .gitignore \# Git exclusions  
> ├── eslint.config.js \# ESLint 10 flat configuration  
> ├── index.html \# Main HTML entry page  
> ├── package.json \# Dependencies and npm scripts  
> ├── package-lock.json \# Locked dependency versions  
> ├── vite.config.js \# Vite, React and Tailwind v4  
> ├── README.md \# Project documentation  
> ├── public/  
> │ ├── airCargo.jpg  
> │ ├── favicon.svg  
> │ └── supplyChain.png \# Local image: /supplyChain.png  
> └── src/  
> ├── main.jsx \# React application entry point  
> ├── index.css \# Global styles, theme, keyframes  
> ├── App.jsx \# Page sections and MotionConfig  
> └── components/  
> ├── common/ \# Shared UI, styles and animations  
> │ ├── BackgroundOverlay.jsx  
> │ ├── Button.jsx  
> │ ├── Container.jsx  
> │ ├── EnquiryForm.jsx  
> │ ├── GlassCard.jsx  
> │ ├── HeroServices.jsx  
> │ ├── motionConfig.js  
> │ ├── MotionPrimitives.jsx  
> │ ├── muiStyles.js  
> │ ├── OptionToggleGroup.jsx  
> │ ├── SectionHeading.jsx  
> │ └── SectionWrapper.jsx  
> ├── layout/ \# Shared layout components  
> │ ├── Footer.jsx  
> │ └── Navbar.jsx  
> └── sections/ \# 16 homepage sections  
> ├── AboutNeon.jsx  
> ├── BusinessEnquiry.jsx  
> ├── Compliance.jsx  
> ├── Documentation.jsx  
> ├── GlobalNetwork.jsx  
> ├── Hero.jsx  
> ├── Procurement.jsx  
> ├── ProcurementBenefits.jsx  
> ├── Products.jsx  
> ├── QualityAssurance.jsx  
> ├── Services.jsx  
> ├── SupplyChain.jsx  
> ├── Testimonials.jsx  
> ├── TradeProcess.jsx  
> ├── Warehousing.jsx  
> └── WhyNeon.jsx

## Purpose of Key Root and Configuration Files

- **index.html:** The main HTML file and starting point for React.

- **vite.config.js:** Contains the Vite configuration and connects React and Tailwind CSS to the project.

- **eslint.config.js:** Defines code quality rules and identifies coding mistakes.

- **package.json:** Contains project information, dependencies and commands for running, building and checking the code.

- **public/: Contains local air cargo and supply chain images and the SVG favicon. Other images are loaded from external URLs.**

## How Files Are Connected

1.  index.html loads the main React entry file, src/main.jsx.

2.  main.jsx imports global styles from index.css and starts the application by rendering App.jsx.

3.  App.jsx combines Navbar, all 16 homepage sections and Footer in order. It also manages global animation settings.

4.  Section components use shared files in src/components/common/ to maintain consistent design, styling and animations.

# 3. Component-wise Explanation

## 3.1 Entry and Root Files

### src/main.jsx

**Purpose:** Starts the React application and mounts it to the root element (#root) in the browser.

**How it works:** createRoot finds the root element and renders App inside StrictMode.

**StrictMode:** Runs extra checks during development, including running effects again to help identify cleanup issues.

### src/App.jsx

**Purpose:** Assembles the complete homepage.

**How it works: Wraps the page in MotionConfig with reducedMotion set to user, then renders Navbar, the 16 section components and Footer.**

**Section order: Hero, Services, Products, Procurement, ProcurementBenefits, Documentation, Compliance, QualityAssurance, SupplyChain, TradeProcess, Warehousing, GlobalNetwork, AboutNeon, WhyNeon, Testimonials and EnquiryCTA (imported from BusinessEnquiry.jsx).**

**Props, hooks and state:** None.

**Animations:** MotionConfig applies the operating system’s reduced-motion preferences to Motion components across the site.

## 3.2 Common Components (src/components/common/)

### Container.jsx

Location: src/components/common/Container.jsx

**Purpose:** Keeps content within a consistent maximum width and adds horizontal spacing.

**Props:** children (content) and className (optional additional styles; empty by default).

**Styling:** Full width, max-w-7xl, centered with mx-auto, and responsive horizontal padding (px-5, md:px-8, lg:px-10).

**Hooks, state and handlers:** None.

**Used in: SectionWrapper.jsx, Navbar.jsx, Hero.jsx and Footer.jsx.**

### SectionWrapper.jsx

Location: src/components/common/SectionWrapper.jsx

**Purpose:** Provides a common section layout with Container and padding so the same structure does not need to be repeated.

**Props:** id adds an anchor such as \#products, \#procurement, \#trade-process, \#global-network or \#contact. className adds section styling (empty by default); containerClassName passes styling to Container (empty by default).

**Padding options:** The default option is default: py-16, md:py-20, lg:py-24; compact: py-14, md:py-16, lg:py-20; products: py-20, md:py-24; none: no built-in padding.

**Other props:** background accepts optional content behind Container, such as BackgroundOverlay. withContainer is true by default and controls whether content is wrapped inside Container.

**Dependency:** Container.jsx.

**Used in:** 13 sections: Products, Procurement, ProcurementBenefits, Documentation, Compliance, QualityAssurance, SupplyChain, TradeProcess, Warehousing, GlobalNetwork, WhyNeon, Testimonials and BusinessEnquiry.

### BackgroundOverlay.jsx

Location: src/components/common/BackgroundOverlay.jsx

**Purpose:** Displays a full-width background image with a dark tint to make foreground content easier to read.

**Props:** image, alt (empty by default), overlayClassName (bg-primary/85 by default), className (empty), useImg (false) and loading (lazy).

**How it works:** When useImg is true, the component renders an image using object-cover and an overlay. Warehousing uses this option for lazy loading and meaningful alt text. By default, it uses a CSS background image (bg-cover, bg-center) and a separate overlay (z-0).

**Used in:** ProcurementBenefits.jsx, Warehousing.jsx, GlobalNetwork.jsx and BusinessEnquiry.jsx.

### Button.jsx

Location: src/components/common/Button.jsx

**Purpose:** Provides reusable call-to-action links with consistent spacing, button radius, text styles and hover transitions.

**Props:** children, href (defaults to \#), variant (defaults to primary) and className (empty by default).

**Variants:** primary: cyan background and navy text, changing to navy and white on hover. primaryLight: cyan and navy, changing to white background on hover. secondary: white and navy, changing to cyan on hover. outline: white outline and white text, changing to a white background with navy text on hover.

**Used in: Navbar.jsx, Hero.jsx and GlobalNetwork.jsx (among existing CTA locations).**

### GlassCard.jsx

Location: src/components/common/GlassCard.jsx

**Purpose:** Displays reusable translucent dark feature cards over navy, image-backed sections.

**Props:** icon, title, description, className (empty by default), iconClassName, titleClassName and descriptionClassName.

**Styling:** Full-height cards with rounded-xl corners, a light translucent border (border-white/15) and p-5 padding. Blur, hover and text styling can be customized.

**Used in:** ProcurementBenefits.jsx, Warehousing.jsx and GlobalNetwork.jsx.

### SectionHeading.jsx

Location: src/components/common/SectionHeading.jsx

**Purpose:** Displays the section label, heading and optional description, including scroll-reveal animations.

**Props:** eyebrow (small label), title, description, centered (false), light (false), wrapperClassName, eyebrowClassName, titleClassName and descriptionClassName.

**How it works:** Shows the description only when supplied. The light option switches text colors and centered aligns the heading to the center.

**Animations:** The label fades up over 1.0s with no delay; the title over 1.1s with a 0.12s delay; the description over 1.1s with a 0.24s delay.

**Used in: 14 sections: Services, Products, Procurement, ProcurementBenefits, Documentation, Compliance, QualityAssurance, SupplyChain, TradeProcess, Warehousing, WhyNeon, Testimonials, GlobalNetwork and BusinessEnquiry.**

### OptionToggleGroup.jsx

Location: src/components/common/OptionToggleGroup.jsx

**Purpose:** Displays a group of buttons for choosing one option, such as Export/Import, Sea/Air/Land or Buyer/Supplier/Other.

**Props:** label, options, value, onChange, variant (native by default), layoutClassName (flex gap-1.5), labelClassName and className (empty).

**How it works:** The mui variant displays a label and Material UI buttons styled through getToggleButtonStyles(active). The native variant displays a label and normal buttons with aria-pressed; active options are navy with white text, inactive options use a subtle background and navy text.

**Dependencies:** @mui/material and muiStyles.js.

**Used in:** EnquiryForm.jsx (two MUI groups) and BusinessEnquiry.jsx (four native groups).

### muiStyles.js

Location: src/components/common/muiStyles.js

**Purpose:** Keeps the Material UI sx styles and color values in one place so forms match the global theme.

**Exports:** THEME_COLORS stores primary, secondary, white, body, muted, textSubtle, border and surfaceSubtle colors. getUnderlineFieldStyles provides styles for standard TextFields, with a default font size of 14px and optional input padding and hover border color. getToggleButtonStyles(active) styles selected and unselected buttons. primaryMuiButtonSx styles the EnquiryForm submit button.

**Used in:** EnquiryForm.jsx, OptionToggleGroup.jsx and BusinessEnquiry.jsx.

### motionConfig.js

Location: src/components/common/motionConfig.js

**Purpose:** Stores shared animation constants separately from components so Vite Fast Refresh follows the react-refresh/only-export-components rule.

**EASE_OUT_CORPORATE:** Uses the values 0.16, 1, 0.3, 1 to make animations slow down smoothly without bouncing.

**VIEWPORT_CONFIG:** Animations run once when any part of an element becomes visible (once: true, amount: some). This helps avoid tall sections or mobile cards staying hidden.

**Used in:** MotionPrimitives.jsx, Navbar.jsx and SupplyChain.jsx.

### MotionPrimitives.jsx

Location: src/components/common/MotionPrimitives.jsx

**Purpose:** Provides reusable Motion animation components for scroll reveals and staggered entrances.

**Reveal:** Animates an element with options for children, variant (fade-up), delay (0), duration (1.05), distance (20), className, as (div), viewport (VIEWPORT_CONFIG), immediate (false), style and other passed props. The static MOTION_TAGS map supports div, span, p, h1–h4, section, article, header, footer, nav, ul, li and a.

**StaggerContainer:** Controls sequential child animations using defaults of 0.16s stagger and 0.08s delayChildren; also supports as (div), viewport (VIEWPORT_CONFIG), immediate (false) and other options.

**StaggerItem:** Animates a child with defaults of fade-up, 1.0s duration, 18px distance and as (div).

**Variants:** fade-up, fade-down, fade-in, slide-left (enters from the right), slide-right (enters from the left) and scale (0.96 to 1).

**Used in: Navbar, Footer, SectionHeading, HeroServices and all 16 sections.**

### EnquiryForm.jsx

Location: src/components/common/EnquiryForm.jsx

**Purpose:** Displays the compact Trade Enquiry form on the right side of the Hero section.

**Hooks and state:** formData stores inquiry (Export by default), email, product, origin, destination (blank by default) and transportation (Sea by default). submitted controls whether the confirmation is visible.

**Handlers:** handleChange updates the edited field while preserving other values and clears the old confirmation. handleSubmit prevents a page reload, logs the enquiry details to the browser console and marks the form as submitted.

**Confirmation:** Shows “Your enquiry has been validated successfully!” only after submission.

**Dependencies:** Material UI TextField and Button, ArrowForwardRoundedIcon, OptionToggleGroup and muiStyles.

### HeroServices.jsx

Location: src/components/common/HeroServices.jsx

**Purpose:** Displays a translucent three-column strip in the Hero, linking Sea Freight, Air Freight and Land Transportation to \#services.

**Animations:** The items appear in sequence immediately: 0.16s stagger, 0.3s delayChildren and 1.0s duration. Links use color transitions to avoid conflicts with Motion transforms.

**Dependencies:** MUI icons and MotionPrimitives.

## 3.3 Layout Components (src/components/layout/)

### Navbar.jsx

Location: src/components/layout/Navbar.jsx

**Purpose:** A sticky top navigation bar with brand logo, six desktop section links, CTA button and a mobile hamburger menu.

**Hooks and state:** menuOpen starts as false and tracks whether the mobile menu is open.

**Handlers:** The menu button toggles menuOpen; selecting a mobile navigation link closes the menu.

**Accessibility:** The menu button uses aria-label (Toggle navigation) and aria-expanded to indicate its current state.

**Animations:** The desktop logo, links and CTA use immediate Reveal animations (0.85s duration; delays of 0, 0.08 and 0.16s). The mobile menu uses AnimatePresence and motion.div for a 0.38s opening/closing animation without changing the header’s sticky position.

**Responsive design:** Desktop navigation and CTA appear at 1024px and above (lg). Below this width, a hamburger button and menu are displayed.

### Footer.jsx

Location: src/components/layout/Footer.jsx

**Purpose:** A deep navy, four-column footer with brand information, social links, Quick Links, Our Services, an email CTA and a copyright year updated automatically using the current year.

**Animations:** StaggerContainer animates the four columns with a 0.16s stagger. The bottom legal bar uses a fade-in Reveal with 0.25s delay and 1.0s duration.

**Note: Some social and legal links still use placeholder URLs. The latest review reports no duplicate anchor ID issue.**

# 4. Theme and Styling System

Tailwind CSS v4 and Material UI are used to create a consistent, modern and professional design throughout the website.

## Centralized Theme

Common colors, fonts, border radii and shadows are defined in src/index.css. Updating this file makes it easier to maintain the overall design.

| **Design element**   | **Value**            |
|----------------------|----------------------|
| Primary color        | \#0B1E36 (Navy Blue) |
| Secondary color      | \#11B8C5 (Cyan)      |
| Accent color         | \#18C5D1             |
| Heading color        | \#14253B             |
| Body text color      | \#64748B             |
| Font family          | Inter                |
| Card border radius   | 12px                 |
| Button border radius | 8px                  |

## Material UI Integration

The src/components/common/muiStyles.js file contains shared styles for form inputs, buttons and toggle controls so they match the website theme.

## Responsive Design

Tailwind responsive breakpoints adjust layouts, spacing, text sizes and components for mobile, tablet and desktop screens.

# 5. Animation System

The project uses Motion and CSS animations for smooth transitions and an interactive experience.

## Animation Files

| **File**             | **Purpose**                             |
|----------------------|-----------------------------------------|
| MotionPrimitives.jsx | Provides reusable animation components. |
| motionConfig.js      | Stores shared animation settings.       |
| index.css            | Contains global CSS animations.         |
| App.jsx              | Manages global Motion configuration.    |

## Animations Used

- Fade-in and slide animations for sections.

- Staggered animations for cards and headings.

- Smooth image transitions and typing effects in the Hero section.

- Animated mobile navigation menu.

- Interactive timeline and progress animations.

- Hover effects on buttons, cards and images.

The project also supports reduced-motion preferences for accessibility.

# 6. Important Functionalities (Step-by-Step)

## 6.1 Responsive Navbar and Mobile Menu

File: Navbar.jsx

- Provides sticky navigation with section links.

- Shows a hamburger menu on smaller screens.

- Closes the mobile menu automatically after a navigation link is selected.

## 6.2 Automatic Hero Slider

File: Hero.jsx

- Displays four slides with automatic transitions every seven seconds.

- Includes an animated typing effect for headings.

- Supports manual navigation using arrows and slide indicators.

## 6.3 Quick Trade Enquiry Form

File: EnquiryForm.jsx

- Collects product, email, origin and destination details.

- Allows users to select the trade type and transportation mode.

- Validates required fields and displays a confirmation message.

- Currently works on the frontend only.

## 6.4 Automatic Product Carousel

File: Products.jsx

- Displays products in a horizontal scrolling layout.

- Returns automatically to the first product after reaching the end.

- Supports manual navigation and pauses during user interaction.

## 6.5 Interactive Trade Process Timeline

File: TradeProcess.jsx

- Displays six steps of the international trade process.

- Highlights active steps based on scrolling or selection.

- Uses a horizontal layout on desktop and a vertical layout on smaller screens.

## 6.6 Dynamic Business Enquiry Form

File: BusinessEnquiry.jsx

- Provides General, Business Quote and Partnership forms.

- Switches between forms without changing the overall layout.

- Uses native HTML5 validation on submission, including required fields, email type and phone patterns. Valid data is logged to the console and a confirmation message appears.

# 7. React and JavaScript Concepts Used

| **Concept**           | **Purpose**                                                   |
|-----------------------|---------------------------------------------------------------|
| Functional Components | Creates independent, reusable UI components.                  |
| JSX                   | Defines the website user interface.                           |
| Props                 | Passes data between components.                               |
| useState              | Manages menus, sliders, forms and active steps.               |
| useEffect             | Handles timers and scroll-based functionality.                |
| useRef                | Provides direct access to DOM elements.                       |
| Conditional Rendering | Displays content based on conditions.                         |
| Array Mapping         | Dynamically displays cards, products and lists.               |
| Event Handling        | Handles clicks, form submissions and other user interactions. |
| IntersectionObserver  | Detects when elements enter the visible screen area.          |
| FormData API          | Collects values entered in forms.                             |
| Component Composition | Combines smaller components to build complete sections.       |

# 8. Project Execution Flow

1.  index.html — The starting point of the website.

2.  main.jsx — Initializes React and imports global styles.

3.  index.css — Provides the global theme, styling and CSS animations.

4.  App.jsx — Combines Navbar, all homepage sections and Footer.

5.  Section components — Display each homepage section and manage its functionality.

6.  Common components — Provide reusable UI elements, styles and animations across the website.

When users interact with the website, React updates the necessary components without reloading the entire page.

# 9. Project Limitations and Future Improvements

## Current Limitations

- Enquiry forms are frontend-only and are not connected to a backend.

- Some footer links and contact details are placeholders.

- Testimonials do not contain verified client reviews.

- Most website images depend on external URLs.

- SEO metadata, footer link behavior and social accessibility labels need improvement.

- Native validation does not reject whitespace-only multiline text; phone numbers must omit spaces and hyphens.

- Latest review: ESLint passed with zero errors or warnings; production build passed with a chunk size warning (598.74 kB). Manual browser, responsive, form and npm audit checks remain pending.

## Future Improvements

- Integrate enquiry forms with a backend API or email service.

- Add real business contact information and client testimonials.

- Optimize images and application loading performance.

- Add server-side validation and actual submission feedback after backend integration.

- Complete footer links, SEO metadata and accessibility improvements.

- Add dedicated pages, shipment tracking and CRM integration if required.
