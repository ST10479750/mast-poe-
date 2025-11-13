# Christoffel's Kitchen Restaurant App

## Overview
Christoffel's Kitchen is a comprehensive restaurant management and customer ordering app built with React Native and Expo. It features chef-only controls, live customer menu, today's specials, combo specials, cart functionality, and a modern, responsive UI. The app is designed for both restaurant staff and customers, supporting real-time updates and seamless user experience.

---

## Features
- **Chef Login & Controls:** Secure chef login through tapping on the logo to use login credentials, menu management, add/edit/remove items, and manage today's specials.
- **Menu Management:** Add, edit, and remove dishes/beverages. Advanced sorting and filtering by type, course, and price.
- **Today's Specials:** Chef can mark items or combos as specials, set new prices, and display old prices.
- **Combo Specials:** Create combo specials by selecting two dishes and setting a combo price.
- **Customer Menu:** Browse menu by course/type, add items to cart, and view item details.
- **Cart & Order:** Floating cart icon shows current order. Place order from cart screen, remove items, and view totals.
- **Live Updates:** All changes reflect instantly across screens for both chef and customer.
- **Modern UI:** Custom logo, gradients, themed colors, and responsive design for mobile devices.

---

## Folder Structure
```
├── App.tsx
├── README.md
├── app.json
├── babel.config.js
├── package.json
├── myapp/
│   ├── package.json
│   ├── README.md
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── App.test.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   └── ...
├── screens/
│   ├── AddDishScreen.tsx
│   ├── HomeScreen.tsx
│   ├── LoginScreen.tsx
│   ├── MenuScreen.tsx
│   ├── OrderScreen.tsx
│   └── SpecialScreen.tsx
└── src/
    └── types/
        ├── navigation.d.ts
        └── react-native.d.ts
```

---

## Key Screens & Components
- **HomeScreen:** Dashboard, chef controls, today's specials, sorting/filtering.
- **LoginScreen:** Chef login, menu management, add/remove specials, combo builder.
- **MenuScreen:** Customer menu, add to cart, view menu by course/type, floating cart icon.
- **OrderScreen:** Cart, order summary, remove items, place order.
- **AddDishScreen:** Add new dish or beverage.
- **SpecialScreen:** (Optional) Manage and view specials.

---

## Setup & Installation
1. **Install dependencies:**
   ```sh
   npm install
   expo install
   ```
2. **Start the app:**
   ```sh
   expo start
   ```
3. **Run on device/emulator:**
   - Scan the QR code with Expo Go or run on an emulator.

---

## Usage Guide
- **Chef Login:** Tap the logo on the home screen to access chef login. Use credentials `chef` / `password123`.
- **Menu Management:** Use the dashboard to add, edit, or remove menu items.
- **Mark Specials:** Select items and set new prices to mark as today's specials or combos.
- **Customer Order:** Browse menu, tap "Add to Order" to add items to cart. Tap the floating cart icon to view and place your order.
- **Order Management:** Remove items from cart, view totals, and place order.

---

## Changelog
### v1.0.0 (Initial Release)
- Project scaffolded with Expo and React Native.
- Basic navigation and screen structure implemented.
- Chef login and menu management features added.
- Customer menu and order flow created.

### v1.1.0
- Added sorting and filtering for menu items.
- Implemented today's specials and combo specials logic.
- Improved UI with gradients, logo, and custom styles.
- Added cart functionality and floating cart icon.

### v1.2.0
- Refactored state management for menu and order.
- Fixed bugs with order/cart logic and chef controls.
- Enhanced error handling and prop passing.
- Updated README and documentation.

### v1.3.0
- Improved accessibility and mobile responsiveness.
- Final bug fixes and code cleanup.

---

## References (Harvard Style)
- Expo Documentation (2025) *Expo CLI and Managed Workflow*. Available at: https://docs.expo.dev/ (Accessed: 13 November 2025).
- React Native Documentation (2025) *React Native Components and APIs*. Available at: https://reactnative.dev/docs/components-and-apis (Accessed: 13 November 2025).
- Facebook (2025) *React: A JavaScript library for building user interfaces*. Available at: https://react.dev/ (Accessed: 13 November 2025).
- IIE Varsity (2025) *Mast5112 Module: Restaurant App Data Structures*. Internal course material.
- Stack Overflow (2025) *React Native: How to use FlatList and ScrollView for horizontal scrolling*. Available at: https://stackoverflow.com/questions/tagged/react-native (Accessed: 13 November 2025).

---

## Technologies Used
- React Native
- Expo
- TypeScript
- Custom styles and assets

## Customization
- Add your own logo to `assets/logo.jpg`.
- Edit menu items and specials in `App.tsx` or via the chef dashboard.
- Adjust theme colors in each screen's style section.

.
