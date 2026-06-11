# HimShakti Food Processing

HimShakti is a product-based company established in 2005 that specializes in converting raw Himalayan millets, fruits, and spices into high-quality packaged snacks, juices, and traditional pickles. This project is a front-end web application designed to showcase their heritage, products, and services, providing an easy-to-use ordering system for customers.

## Features

- **Product Catalog**: Browse through categorized offerings including Himalayan snacks, fresh juices, and traditional pickles.
- **Dynamic Shopping Cart**: A fully functional cart system that persists using `localStorage`, allowing users to manage their selections across different pages.
- **Interactive Product Details**: Modals providing in-depth information, stats, and customer reviews for each product.
- **WhatsApp Integration**: Place orders directly through WhatsApp, with pre-filled order details including itemized lists and delivery information.
- **Smart Recommendations**: An intelligent recommendation engine that suggests product combos based on the items currently in the user's cart.
- **Geolocation Integration**: Auto-fill delivery addresses using the browser's Geolocation API (via OpenStreetMap) for a smoother checkout experience.
- **Responsive Design**: A mobile-first approach ensuring a seamless experience across desktops, tablets, and smartphones.

## Technologies Used

- **HTML5**: Structured markup for accessibility and SEO.
- **CSS3**: Custom styling using CSS variables, Flexbox, Grid, and keyframe animations.
- **JavaScript (ES6+)**: Vanilla JS for DOM manipulation, state management (cart), and API integrations.
- **OpenStreetMap/Nominatim**: Used for reverse geocoding to translate coordinates into readable addresses.

## Project Structure

- `index.html`: The main landing page featuring the hero section, category previews, services, and the checkout system.
- `about.html`: Details the company's history, mission, and core values.
- `snacks.html`, `juices.html`, `pickles.html`: Dedicated category pages listing detailed product cards.
- `styles.css`: The central stylesheet containing the design system, typography, and responsive media queries.
- `script.js`: The main logic hub handling cart operations, modal triggers, location services, and WhatsApp message generation.

## How to Run

1. Clone or download the repository.
2. Open `index.html` in any modern web browser.
3. No build steps or local servers are required as the project uses vanilla web technologies.

## Key Functionalities

### Order Flow
1. Users add items to the cart from category pages or product modals.
2. The cart automatically updates the header badge and the checkout summary.
3. At checkout, users can use the "Detect Location" feature to fill in their address.
4. Clicking "Confirm Order" or "Order via WhatsApp" generates a formatted message and opens it in WhatsApp for final submission.

---
© 2026 HimShakti Food Processing. All rights reserved.