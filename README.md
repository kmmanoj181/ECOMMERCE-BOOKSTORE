# 📚 BookHaven - Modern eCommerce Bookstore

A complete, production-quality responsive front-end eCommerce bookstore application built with React.js. BookHaven provides a seamless shopping experience across all devices with a modern, clean UI and comprehensive features.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![React Router](https://img.shields.io/badge/React_Router-6.20.0-red)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🏠 Home Page
- Eye-catching hero banner with gradient background
- Featured books showcase
- Best sellers section
- Browse by category cards
- Newsletter subscription
- Responsive design

### 📖 Books Listing
- Grid layout with book cards
- Advanced filtering:
  - Category filter
  - Price range slider
  - Minimum rating filter
  - Search by title/author
- Multiple sorting options:
  - Price (low to high / high to low)
  - Highest rated
  - Newest first
- Real-time filter updates
- Empty state handling

### 📕 Book Details
- Large book image display
- Comprehensive book information
- Star rating system
- Quantity selector
- Add to cart functionality
- Buy now option
- Wishlist toggle
- Related books section
- Stock availability indicators
- Breadcrumb navigation

### 🛒 Shopping Cart
- Cart item management
- Quantity increment/decrement
- Remove items
- Price breakdown:
  - Subtotal
  - Tax calculation (10%)
  - Shipping costs (free over $50)
  - Total amount
- Persistent cart (localStorage)
- Empty cart state
- Continue shopping link

### 💳 Checkout Process
Multi-step checkout flow:
1. **Shipping Information** - Full address form
2. **Payment Details** - Mock payment UI
3. **Order Review** - Complete order summary
4. **Order Confirmation** - Success message

### 🎨 UI/UX Features
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Loading States** - Skeleton screens and spinners
- **Toast Notifications** - Success, error, warning, and info messages
- **Smooth Animations** - Fade-in, slide, and hover effects
- **Wishlist System** - Save favorite books
- **Search Functionality** - Real-time search across books
- **Empty States** - Helpful messages when no content
- **Error Handling** - Graceful error displays

### 📄 Additional Pages
- **About Page** - Company story, values, and statistics
- **Contact Page** - Contact form, information, and FAQ

## 🚀 Tech Stack

- **React.js** (18.2.0) - UI library
- **React Router DOM** (6.20.0) - Client-side routing
- **Context API** - State management
- **Local Storage** - Cart and wishlist persistence
- **CSS3** - Styling with custom properties
- **HTML5** - Semantic markup

## 📁 Project Structure

```
bookstore-ecommerce/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BookCard/
│   │   │   ├── BookCard.js
│   │   │   └── BookCard.css
│   │   ├── Button/
│   │   │   ├── Button.js
│   │   │   └── Button.css
│   │   ├── Card/
│   │   │   ├── Card.js
│   │   │   └── Card.css
│   │   ├── Footer/
│   │   │   ├── Footer.js
│   │   │   └── Footer.css
│   │   ├── Input/
│   │   │   ├── Input.js
│   │   │   └── Input.css
│   │   ├── Loading/
│   │   │   ├── Loading.js
│   │   │   └── Loading.css
│   │   ├── Navbar/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── ScrollToTop/
│   │   │   └── ScrollToTop.js
│   │   └── Toast/
│   │       ├── Toast.js
│   │       └── Toast.css
│   ├── context/
│   │   ├── CartContext.js
│   │   └── WishlistContext.js
│   ├── data/
│   │   └── books.json
│   ├── pages/
│   │   ├── About/
│   │   │   ├── About.js
│   │   │   └── About.css
│   │   ├── BookDetails/
│   │   │   ├── BookDetails.js
│   │   │   └── BookDetails.css
│   │   ├── Books/
│   │   │   ├── Books.js
│   │   │   └── Books.css
│   │   ├── Cart/
│   │   │   ├── Cart.js
│   │   │   └── Cart.css
│   │   ├── Checkout/
│   │   │   ├── Checkout.js
│   │   │   └── Checkout.css
│   │   ├── Contact/
│   │   │   ├── Contact.js
│   │   │   └── Contact.css
│   │   └── Home/
│   │       ├── Home.js
│   │       └── Home.css
│   ├── styles/
│   │   ├── App.css
│   │   └── index.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Clone or download the project**
```bash
cd bookstore-ecommerce
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

4. **Open your browser**
Navigate to `http://localhost:3000`

The application will automatically reload when you make changes to the code.

## 📦 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized and ready for deployment.

### `npm test`
Launches the test runner in interactive watch mode.

## 🎨 Design System

### Color Palette
- **Primary**: #2563EB (Blue)
- **Secondary**: #1E293B (Dark Blue)
- **Background**: #F8FAFC (Light Gray)
- **Accent**: #F59E0B (Orange)
- **Text**: #111827 (Dark Gray)
- **Success**: #10B981 (Green)
- **Error**: #EF4444 (Red)

### Typography
- **Font Family**: Inter, system fonts
- **Weights**: 300, 400, 500, 600, 700, 800

### Responsive Breakpoints
- **Mobile**: 320px+
- **Tablet**: 640px+
- **Laptop**: 1024px+
- **Desktop**: 1280px+

## 📚 Mock Data

The application includes 32 books across 7 categories:
- Fiction
- Technology
- Science
- Self-help
- Business
- History
- Biography

Each book includes:
- Title, author, category
- Description
- Price and rating
- Stock availability
- Publication year
- High-quality image

## 🔧 Key Features Implementation

### State Management
- **Context API** for global state (cart, wishlist)
- **Local Storage** for data persistence
- **React Hooks** for component state

### Routing
- **React Router DOM** for navigation
- **Dynamic routes** for book details
- **Query parameters** for filters and search
- **Scroll to top** on route change

### Performance
- **Code splitting** ready
- **Lazy loading** compatible
- **Optimized images**
- **Efficient re-renders**

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Mobile Responsiveness

The application is fully responsive with:
- Mobile-first design approach
- Hamburger menu for mobile navigation
- Touch-friendly buttons and controls
- Optimized layouts for all screen sizes
- Responsive typography and spacing

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deployment Options
- **Vercel**: Connect your repository for automatic deployments
- **Netlify**: Drag and drop the build folder
- **GitHub Pages**: Use `gh-pages` package
- **AWS S3**: Upload build folder to S3 bucket
- **Any static hosting service**

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your own use.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ as a complete eCommerce bookstore demonstration.

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Unsplash for placeholder images
- Google Fonts for Inter font family

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**Happy Reading! 📚**