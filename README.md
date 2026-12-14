# CasaMia – Tra Navigli e Università

Web Communication exam project by Ludovica Pinto.

CasaMia is a refactoring of the website of a real short-term rental apartment in Milan. The aim of the project is to redesign the original website into a warmer, clearer and more effective experience, with a stronger focus on direct bookings.

## What the site includes

- Landing page with hero carousel, apartment concept, gallery, reviews, location and booking calls to action
- About page with information about the apartment and the hosts
- Services page with the six main areas of the apartment
- One reusable room page that changes its content through JavaScript and URL parameters
- Reviews page with real guest reviews from Booking.com and Airbnb
- Booking page with a form that prepares a request for WhatsApp or e-mail
- English and Italian language switch
- Responsive navigation and layout for desktop, tablet and mobile
- Mobile booking bar for quick access to the booking page
- Cookie consent banner and cookie policy
- Google Maps loaded only after the visitor gives consent
- Real photographs of the apartment

## Technologies

- **HTML5** for page structure and semantic elements
- **CSS3** for custom styles, CSS variables, Flexbox, responsive design and media queries
- **Vanilla JavaScript** for translations, booking interactions, room content, gallery behaviour and cookie consent
- **Bootstrap 5.3** for the responsive grid, navbar, carousels, accordion, forms and utilities
- **Google Fonts**: Fraunces for headings and Manrope for body text
- **Git and GitHub** for version control
- **GitHub Pages** for publication
- **Markdown** for project documentation

## Project structure

```text
index.html          landing page
about.html          about CasaMia and the hosts
services.html       rooms and services
room.html           reusable room template
reviews.html        guest reviews
book.html           booking and contact form
cookies.html        cookie policy

style.css           custom styles
script.js           shared translations and JavaScript
about.js            About page translations
services.js         Services page content
room.js             room data and dynamic carousel
reviews.js          Reviews page translations
book.js             booking form logic
cookies.js          cookie consent and map loading

imgs/               logo and apartment photographs
README.md           project documentation
```

## Main technical choices

### Language switch

Translatable elements use the `data-i18n` attribute. English and Italian texts are stored in JavaScript dictionaries.

The selected language is saved in `localStorage`, so it remains consistent while the visitor moves between pages.

The subtitle **“Tra Navigli e Università”** is part of the CasaMia identity and is therefore not translated.

### Reusable room template

Instead of creating a separate HTML page for every room, the website uses one `room.html` template.

The selected environment is passed through the URL, for example:

```text
room.html?room=kitchen
room.html?room=living
```

JavaScript reads the parameter and loads the correct texts and photographs.

### Booking

The project is a static website and does not use a server-side booking system.

The booking form collects dates and number of guests and creates a ready-to-send message. The visitor can continue through:

- WhatsApp
- e-mail using `mailto:`

Nothing is sent automatically by the website. The visitor confirms the message from their own application.

### Privacy and cookies

The website remembers:

- the selected language
- the visitor's cookie choice

Google Maps is not loaded automatically. The iframe uses `data-src` and is activated only after the visitor accepts the cookie preference.

The choice can later be changed through **Cookie settings** in the footer.

## Design

The visual identity is based on a limited palette derived from the CasaMia logo:

| Colour | Value | Use |
|---|---|---|
| Accent | `#A63A48` | Booking calls to action |
| Secondary | `#1E3A5F` | Titles and dark sections |
| Light | `#F1EFEA` | Main background |
| Logo blue | `#386594` | Details |

**Fraunces** is used for headings and **Manrope** for body text.

The red accent is mainly reserved for booking actions so that the main call to action remains visually recognisable.

## Responsive design

The website uses the Bootstrap responsive grid together with:

- relative units such as `rem` and `%`
- `clamp()` for responsive typography
- flexible images
- Flexbox
- media queries
- Bootstrap breakpoints

The layout was tested at approximately:

- 375 px – smartphone
- 768 px – tablet
- 1280 px – desktop

The mobile version also includes a fixed booking bar.

## Real content

The final version replaces the original visual placeholders with real photographs of the apartment.

Guest reviews are based on real reviews published on:

- **Booking.com**, displayed with their score out of 10
- **Airbnb**, displayed with their 5-star rating

The source platform is clearly indicated on each review.

## Credits

### Concept and development

The website was designed and developed as a refactoring project for the Web Communication exam.

Structure, colour palette, responsive layout, booking flow and interaction choices were developed specifically for CasaMia.

### Images

Apartment photographs were supplied for the CasaMia property. Copyright remains with the respective photographer or rights holder.

### Reviews

Guest review content is adapted from real reviews published on Booking.com and Airbnb. The original platform is identified on the website.

### Fonts and framework

- Fraunces and Manrope – Google Fonts
- Bootstrap 5.3
