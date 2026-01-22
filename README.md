# VOGUE VAULT - E-Commerce Frontend

A beautiful, modern e-commerce site frontend built with pure vanilla JavaScript and AJAX. No frameworks required!

## Features

- **Pure AJAX** - All product data fetched using XMLHttpRequest
- **Shopping Cart** - Fully functional cart with localStorage persistence
- **Product Modal** - Detailed product view with quantity selection
- **Category Filtering** - Filter products by category (Men, Women, Jewelry, Electronics)
- **Live Search** - Real-time product search functionality
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Elegant design with smooth animations
- **Toast Notifications** - Visual feedback for user actions

## Getting Started

1. Simply open `index.html` in a web browser
2. Products are loaded from [Fake Store API](https://fakestoreapi.com)
3. If the API is unavailable, fallback mock data is used

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** - ES6+, AJAX with XMLHttpRequest
- **Fonts** - Cormorant Garamond (display), Outfit (body)

## Project Structure

```
ecommerce-site/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles
├── js/
│   └── app.js          # JavaScript with AJAX
└── README.md           # This file
```

## API

Uses the [Fake Store API](https://fakestoreapi.com) for product data:
- `GET /products` - Fetch all products

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## License

MIT License - Feel free to use for personal or commercial projects.
