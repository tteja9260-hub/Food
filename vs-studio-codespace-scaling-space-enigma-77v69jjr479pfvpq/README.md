# Food Studio

A responsive food ordering web app with phone-based OTP login, search, nearby restaurants, and geolocation support.

## What is included

- `index.html` — app UI with auth, search, location bar, restaurant discovery, and menu/cart
- `styles.css` — responsive styling for all screens and sections
- `app.js` — authentication, geolocation, search, restaurant listing, menu rendering, and cart logic

## Features

- **Phone-based OTP login** — Sign up and login with just phone number and OTP
- **Live location** — Shows current location and nearby restaurants
- **Search & filter** — Search for food items and restaurants
- **Restaurant discovery** — Browse nearby restaurants with ratings and distance
- **All section** — Featured restaurants near you
- **Menu section** — Browse and add items to cart
- **Food images** — Emoji-based food images with responsive layout

## How to use

1. Open `index.html` in a browser.
2. Sign up with your name and phone number.
3. Enter the OTP shown in the toast.
4. Allow location access to see nearby restaurants.
5. Use the search bar to find food or restaurants.
6. Switch between "All", "Nearby Restaurants", and "Menu" tabs.
7. Add items to your cart and checkout.

## Notes

- This app uses browser storage (`localStorage`) for account persistence.
- OTP is simulated and displayed in toast for testing.
- Geolocation uses browser's Geolocation API.
- Food images are emoji-based for easy visual representation.
- To reset, clear browser storage.
