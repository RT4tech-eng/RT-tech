# Project Structure

```
medical-learning-platform/
├── index.html                    # Main HTML file
├── package.json                  # Project dependencies
├── vite.config.js               # Vite configuration
├── README.md                     # Project documentation
├── SETUP_INSTRUCTIONS.md        # Setup guide
├── .gitignore                   # Git ignore rules
│
├── src/
│   ├── main.jsx                 # React entry point
│   ├── App.jsx                  # Main app component with routing
│   ├── App.css                  # App styles
│   ├── index.css                # Global styles & CSS variables
│   │
│   ├── components/              # Reusable components
│   │   ├── Header.jsx           # Navigation header
│   │   └── Header.css           # Header styles
│   │
│   └── pages/                   # Page components
│       ├── Home.jsx             # Landing page
│       ├── Home.css             # Landing page styles
│       ├── Library.jsx          # Medical library/topics browser
│       ├── Library.css          # Library styles
│       ├── Topic.jsx            # Individual topic detail page
│       ├── Topic.css            # Topic page styles
│       ├── Login.jsx            # Authentication page
│       └── Login.css            # Login page styles
```

## Component Hierarchy

```
App
├── Header (on all pages)
│
└── Routes
    ├── Home (/)
    │   ├── Hero Section
    │   ├── Features Grid
    │   ├── Popular Topics
    │   ├── CTA Section
    │   └── Footer
    │
    ├── Library (/library)
    │   ├── Sidebar (Categories)
    │   └── Content
    │       ├── Search Bar
    │       └── Topics List
    │
    ├── Topic (/topic/:id)
    │   ├── Breadcrumb
    │   ├── Topic Header
    │   ├── Tabs Navigation
    │   ├── Tab Content
    │   └── Related Topics
    │
    └── Login (/login)
        ├── Left Panel (Features)
        └── Right Panel (Form)
```

## Pages Overview

### 1. Home Page (/)
**Purpose**: Landing page introducing the platform
**Features**:
- Hero section with search
- Statistics display
- Feature highlights
- Popular specialties grid
- Call-to-action
- Footer with links

### 2. Library Page (/library)
**Purpose**: Browse medical topics by category
**Features**:
- Sidebar with specialty filters
- Search/filter functionality
- Topic cards with descriptions
- Category badges
- Tags for each topic
- Responsive grid layout

### 3. Topic Page (/topic/:id)
**Purpose**: Detailed medical information
**Features**:
- Breadcrumb navigation
- Tabbed interface:
  - Overview (definition, epidemiology, risk factors)
  - Diagnosis (criteria, tests, algorithms)
  - Treatment (immediate, long-term, goals)
  - Clinical Features (symptoms, signs, complications)
- Info boxes with clinical pearls
- Related topics suggestions
- Save/bookmark functionality

### 4. Login Page (/login)
**Purpose**: User authentication
**Features**:
- Toggle between Sign In / Sign Up
- Email/password forms
- Social login buttons (Google, Microsoft)
- Professional profile fields
- Remember me checkbox
- Forgot password link
- Free trial promotion

## Styling System

### CSS Variables (in index.css)
```css
--primary-color: #0066cc      (Blue)
--secondary-color: #00a67e    (Green)
--text-primary: #1a1a1a       (Dark text)
--text-secondary: #666666     (Medium text)
--bg-gray: #f5f7fa            (Light background)
--white: #ffffff              (White)
```

### Responsive Breakpoints
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## Data Structure

### Topic Object Example
```javascript
{
  id: 1,
  title: "Acute Myocardial Infarction",
  category: "cardiology",
  description: "...",
  tags: ["Emergency", "Critical Care"],
  lastUpdated: "2024-01-15",
  overview: "...",
  definition: "...",
  epidemiology: {...},
  clinicalPresentation: {...},
  diagnosis: {...},
  treatment: {...},
  complications: [...]
}
```

## Routing

- `/` - Home page
- `/library` - Browse all topics
- `/library?category=cardiology` - Filter by category
- `/library?search=diabetes` - Search topics
- `/topic/1` - Specific topic detail
- `/login` - Authentication page

## Key Features Implemented

✅ **Navigation**
- Sticky header with search
- Breadcrumb trails
- Back navigation
- Responsive menu

✅ **Search & Filter**
- Global search in header
- Category filtering
- Topic search in library
- URL parameter support

✅ **Responsive Design**
- Mobile-first approach
- Flexible grids
- Adaptive typography
- Touch-friendly buttons

✅ **User Experience**
- Smooth transitions
- Hover effects
- Loading states
- Empty states

✅ **Medical Content**
- 8 sample topics
- 9 medical specialties
- Structured information
- Clinical guidelines format
