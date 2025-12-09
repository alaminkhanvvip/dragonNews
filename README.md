# 🐉 Dragon News

A modern, responsive news portal built with React and Firebase, delivering the latest news with a sleek user interface.

## ✨ Features

- **📱 Fully Responsive Design** - Optimized for all devices
- **🔐 Firebase Authentication** - Secure login with Google integration
- **📰 Dynamic News Categories** - Browse news by different categories
- **🔒 Protected Routes** - Private news details for authenticated users
- **⚡ Fast Loading** - Optimized performance with React Router
- **🎨 Modern UI** - Clean design with Tailwind CSS and DaisyUI

## 🚀 Live Demo

[View Live Site](https://dragon-news01.web.app)

## 🛠️ Tech Stack

- **Frontend:** React 19, React Router DOM
- **Styling:** Tailwind CSS, DaisyUI
- **Authentication:** Firebase Auth
- **Hosting:** Firebase Hosting
- **Icons:** React Icons
- **Animations:** React Fast Marquee

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/alaminkhanvvip/dragonNews.git
   cd dragonNews
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout_components/   # Layout specific components
│   └── pages/              # Page components
├── contexts/           # React Context providers
├── firebase/           # Firebase configuration
├── Layout/             # Layout components
├── provider/           # Context providers
├── routes/             # Route configurations
└── assets/             # Static assets
```

## 🔑 Key Features Explained

### Authentication System
- **Google Sign-in** - One-click authentication
- **Email/Password** - Traditional registration and login
- **Protected Routes** - Secure access to premium content
- **User Profile** - Display user information and avatar

### News Management
- **Category Navigation** - Browse news by categories
- **Latest News Ticker** - Scrolling latest headlines
- **Detailed Articles** - Full article view with author info
- **Responsive Cards** - Mobile-optimized news cards

### User Experience
- **Loading States** - Smooth loading indicators
- **Error Handling** - Graceful error management
- **Mobile First** - Responsive design approach
- **Fast Navigation** - Client-side routing

## 🎨 Design Highlights

- **Clean Typography** - Poppins font family
- **Consistent Spacing** - Tailwind CSS utilities
- **Interactive Elements** - Hover effects and transitions
- **Color Scheme** - Professional news portal aesthetics
- **Component Library** - DaisyUI components

## 🚀 Deployment

The project is configured for Firebase Hosting:

```bash
npm run build
firebase deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Programming Hero](https://programming-hero.com) for the news API
- [Firebase](https://firebase.google.com) for authentication and hosting
- [Tailwind CSS](https://tailwindcss.com) for styling
- [React Icons](https://react-icons.github.io/react-icons/) for beautiful icons

---

<div align="center">
  <p>Made with ❤️ by <a href="https://github.com/alaminkhanvvip">Al-Amin Khan</a></p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>