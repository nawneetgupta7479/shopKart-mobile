<div align="center">
  <h1>🛒 ShopKart Mobile</h1>
  <p>A modern, feature-rich e-commerce mobile application built with React Native and Expo</p>
  
  ![React Native](https://img.shields.io/badge/React_Native-0.74-61DAFB?style=for-the-badge&logo=react&logoColor=white)
  ![Expo](https://img.shields.io/badge/Expo-51-000020?style=for-the-badge&logo=expo&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
  ![Stripe](https://img.shields.io/badge/Stripe-Payments-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
</div>

---

## 📱 Screenshots

<div align="center">
  <table>
    <tr>
      <td align="center"><strong>Shop</strong></td>
      <td align="center"><strong>Product Details</strong></td>
      <td align="center"><strong>Cart</strong></td>
      <td align="center"><strong>Profile</strong></td>
    </tr>
    <tr>
      <td><img src="./assets/images/shop1.png" width="200"/></td>
      <td><img src="./assets/images/shop4.png" width="200"/></td>
      <td><img src="./assets/images/shop2.png" width="200"/></td>
      <td><img src="./assets/images/shop3.png" width="200"/></td>
    </tr>
  </table>
</div>

---

## ✨ Features

### 🛍️ Shopping Experience
- **Product Browsing** - Browse products with category filtering and search
- **Product Details** - View detailed product information, images, and reviews
- **Wishlist** - Save favorite products for later
- **Reviews & Ratings** - Read and write product reviews

### 🛒 Cart & Checkout
- **Shopping Cart** - Add, update, and remove items from cart
- **Secure Payments** - Stripe integration for safe transactions
- **Multiple Addresses** - Manage shipping addresses
- **Order Tracking** - Track order status and history

### 👤 User Management
- **Authentication** - Secure login with Clerk (Google & Apple OAuth)
- **Profile Management** - View and edit profile information
- **Privacy & Security** - Manage account security settings
- **Payment History** - View past transactions

### 🎨 UI/UX
- **Modern Dark Theme** - Beautiful dark mode interface
- **Pull to Refresh** - Refresh data with swipe gesture
- **Smooth Animations** - Fluid transitions and interactions
- **Responsive Design** - Optimized for all screen sizes

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React Native 0.74 with Expo 51 |
| **Language** | TypeScript 5.3 |
| **Navigation** | Expo Router (File-based routing) |
| **Styling** | NativeWind (Tailwind CSS) |
| **State Management** | TanStack Query (React Query) |
| **Authentication** | Clerk |
| **Payments** | Stripe |
| **HTTP Client** | Axios |
| **Images** | Expo Image |
| **Icons** | Expo Vector Icons (Ionicons) |

---

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/nawneetgupta7479/shopKart-mobile.git
cd shopKart-mobile
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Environment Setup**

Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_API_URL=your_backend_api_url
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

4. **Start the development server**
```bash
npx expo start
```

5. **Run on device/emulator**
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app for physical device

---

## 📁 Project Structure

```
shopKart-mobile/
├── app/                      # Expo Router pages
│   ├── (auth)/              # Authentication screens
│   │   └── index.tsx        # Login screen
│   ├── (tabs)/              # Main tab navigation
│   │   ├── index.tsx        # Shop/Home screen
│   │   ├── cart.tsx         # Cart screen
│   │   ├── profile.tsx      # Profile screen
│   │   └── _layout.tsx      # Tab layout
│   ├── (profile)/           # Profile related screens
│   │   ├── orders.tsx       # Order history
│   │   ├── wishlist.tsx     # Wishlist
│   │   ├── addresses.tsx    # Address management
│   │   ├── payment-history.tsx
│   │   ├── privacy-security.tsx
│   │   ├── help-support.tsx
│   │   ├── about.tsx
│   │   ├── terms-of-service.tsx
│   │   ├── privacy-policy.tsx
│   │   └── licenses.tsx
│   ├── product/             # Product screens
│   │   └── [id].tsx         # Product details
│   └── _layout.tsx          # Root layout
├── components/              # Reusable components
│   ├── SafeScreen.tsx
│   ├── ProductsGrid.tsx
│   ├── ProductCard.tsx
│   └── ...
├── hooks/                   # Custom hooks
│   ├── useProducts.ts
│   ├── useCart.ts
│   ├── useOrders.ts
│   ├── useWishlist.ts
│   ├── useAddresses.ts
│   ├── useReviews.ts
│   └── ...
├── lib/                     # Utilities
│   └── api.ts              # Axios instance
├── assets/                  # Images and fonts
└── types/                   # TypeScript types
```

---

## 🔌 API Endpoints

The app communicates with a backend API. Required endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product details |
| GET | `/cart` | Get user's cart |
| POST | `/cart` | Add item to cart |
| PUT | `/cart` | Update cart item |
| DELETE | `/cart/:productId` | Remove from cart |
| GET | `/orders` | Get user's orders |
| POST | `/orders` | Create order |
| GET | `/wishlist` | Get wishlist |
| POST | `/wishlist` | Add to wishlist |
| DELETE | `/wishlist/:productId` | Remove from wishlist |
| GET | `/addresses` | Get user addresses |
| POST | `/addresses` | Add address |
| PUT | `/addresses/:id` | Update address |
| DELETE | `/addresses/:id` | Delete address |
| GET | `/reviews/:productId` | Get product reviews |
| POST | `/reviews` | Add review |
| POST | `/payments/create-payment-intent` | Create Stripe payment |
| GET | `/payments/history` | Get payment history |
| POST | `/support/issues` | Submit support issue |

---

## 🎨 Theme Colors

```javascript
{
  primary: "#1DB954",           // Green
  background: "#121212",        // Dark background
  "background-lighter": "#1E1E1E",
  surface: "#1E1E1E",           // Card background
  "text-primary": "#FFFFFF",
  "text-secondary": "#999999",
}
```

---

## 🔐 Authentication

The app uses [Clerk](https://clerk.com/) for authentication with support for:
- ✅ Google OAuth
- ✅ Apple OAuth (iOS)
- ✅ Secure session management

---

## 💳 Payments

Integrated with [Stripe](https://stripe.com/) for secure payments:
- Credit/Debit card payments
- Secure payment sheet
- Payment history tracking

---

## 🚀 Building for Production

### iOS
```bash
npx expo build:ios
# or with EAS
eas build --platform ios
```

### Android
```bash
npx expo build:android
# or with EAS
eas build --platform android
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Nawneet Gupta**

[![GitHub](https://img.shields.io/badge/GitHub-nawneetgupta7479-181717?style=for-the-badge&logo=github)](https://github.com/nawneetgupta7479)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/nawneetgupta)

---

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) - Amazing React Native framework
- [Clerk](https://clerk.com/) - Authentication made easy
- [Stripe](https://stripe.com/) - Payment processing
- [TanStack Query](https://tanstack.com/query) - Data fetching
- [NativeWind](https://www.nativewind.dev/) - Tailwind for React Native

---

<div align="center">
  <p>Made with ❤️ by Nawneet Gupta</p>
  <p>⭐ Star this repo if you find it helpful!</p>
</div>