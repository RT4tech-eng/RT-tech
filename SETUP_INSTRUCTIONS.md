# Setup Instructions

## Prerequisites

Before running this application, ensure you have the following installed:

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js) or **yarn**
   - Verify npm: `npm --version`

## Installation Steps

### Step 1: Install Dependencies

Open a terminal in the project root directory and run:

```bash
npm install
```

This will install all required packages:
- react
- react-dom
- react-router-dom
- vite
- @vitejs/plugin-react

### Step 2: Start Development Server

```bash
npm run dev
```

The application will start at: **http://localhost:3000**

### Step 3: Build for Production (Optional)

```bash
npm run build
```

The optimized production files will be in the `dist` folder.

### Step 4: Preview Production Build (Optional)

```bash
npm run preview
```

## Quick Start Guide

### For Windows Users:

1. Install Node.js from https://nodejs.org/
2. Open PowerShell or Command Prompt
3. Navigate to the project folder:
   ```
   cd path\to\project
   ```
4. Run:
   ```
   npm install
   npm run dev
   ```

### For Mac/Linux Users:

1. Install Node.js from https://nodejs.org/
2. Open Terminal
3. Navigate to the project folder:
   ```
   cd path/to/project
   ```
4. Run:
   ```bash
   npm install
   npm run dev
   ```

## Troubleshooting

### "npm is not recognized" Error

- **Solution**: Install Node.js from https://nodejs.org/
- After installation, restart your terminal/command prompt

### Port Already in Use

- **Solution**: The app will automatically try port 3001, 3002, etc.
- Or change the port in `vite.config.js`

### Dependencies Installation Fails

- **Solution**: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

## Features to Test

Once the app is running, try these features:

1. **Home Page** (`/`)
   - Browse landing page
   - Click on popular specialties
   - Try the search bar

2. **Library** (`/library`)
   - Filter by specialty categories
   - Search for topics
   - Click on any topic card

3. **Topic Details** (`/topic/1`)
   - Navigate through tabs (Overview, Diagnosis, Treatment, Clinical)
   - View structured medical information
   - Check related topics

4. **Login Page** (`/login`)
   - Toggle between Sign In and Sign Up
   - View form validation
   - Social login buttons (UI only)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Features

✅ **Modern React Application**
- React 18 with hooks
- React Router for navigation
- Vite for fast development

✅ **Medical Content Platform**
- Browse medical topics by specialty
- Detailed topic pages with tabs
- Search functionality

✅ **Professional UI/UX**
- Responsive design (mobile, tablet, desktop)
- Clean, modern interface
- AMBOSS-inspired design

✅ **Authentication**
- Login/Registration forms
- Social authentication UI
- User profile options

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Need Help?

If you encounter any issues:

1. Make sure Node.js is properly installed
2. Delete `node_modules` and reinstall
3. Check the browser console for errors
4. Ensure you're using a supported browser

Enjoy your medical learning platform! 🏥
