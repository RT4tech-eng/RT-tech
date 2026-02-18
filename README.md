# MedLearn - Medical Knowledge Platform

A modern React-based medical learning platform inspired by AMBOSS, designed for healthcare professionals and medical students.

## Features

- 🏥 **Comprehensive Medical Library** - Browse thousands of medical topics organized by specialty
- 🔍 **Smart Search** - Find medical information quickly with intelligent search functionality
- 📚 **Detailed Topic Pages** - Evidence-based content with clinical pearls and guidelines
- 👤 **User Authentication** - Secure login and registration system
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Clean, professional interface with intuitive navigation

## Tech Stack

- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or extract the files

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   └── Header.css
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Home.css
│   │   ├── Library.jsx         # Medical topics library
│   │   ├── Library.css
│   │   ├── Topic.jsx           # Individual topic page
│   │   ├── Topic.css
│   │   ├── Login.jsx           # Authentication page
│   │   └── Login.css
│   ├── App.jsx                 # Main app component
│   ├── App.css
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Features Overview

### Home Page
- Hero section with search functionality
- Feature highlights
- Popular medical specialties
- Call-to-action sections

### Library
- Filterable medical topics by specialty
- Search functionality
- Categorized content (Cardiology, Neurology, etc.)
- Quick links to guidelines and tools

### Topic Pages
- Tabbed interface (Overview, Diagnosis, Treatment, Clinical Features)
- Structured medical information
- Related topics suggestions
- Bookmark and save functionality

### Authentication
- Login and registration forms
- Social authentication options
- Professional profile setup
- 30-day free trial

## Customization

### Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #00a67e;
  /* ... more variables */
}
```

### Content
- Medical topics data is in `src/pages/Library.jsx` and `src/pages/Topic.jsx`
- Add more topics by extending the data arrays
- Customize specialties in the categories array

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a demonstration project created for educational purposes.

## Contributing

This is a sample project. Feel free to fork and customize for your own needs.

## Contact

For questions or feedback, please open an issue in the repository.
