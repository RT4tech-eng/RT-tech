# Demo Guide - MedLearn Platform

## Quick Start

After running `npm install` and `npm run dev`, explore these features:

## 🏠 Home Page Tour

### Hero Section
1. **Large search bar** - Try searching for "diabetes" or "heart"
2. **Statistics display** - Shows 10,000+ topics, 500+ guidelines, 1M+ learners
3. **Start Free Trial button** - Links to login page

### Features Section
- 📚 Comprehensive Library
- 🔍 Smart Search
- ✓ Evidence-Based content
- 📊 Track Progress

### Popular Specialties
Click on any specialty card:
- Cardiology (450 topics)
- Neurology (380 topics)
- Gastroenterology (320 topics)
- And more...

## 📚 Library Page Features

### Access
- Click "Library" in header
- Or click any specialty from home page
- URL: `/library`

### Sidebar Navigation
**Specialty Categories:**
- All Topics (2450)
- Cardiology
- Neurology
- Gastroenterology
- Respiratory
- Endocrinology
- Nephrology
- Hematology
- Infectious Disease

**Quick Links:**
- Clinical Guidelines
- Drug Database
- Calculators
- Exam Questions

### Topic Cards
Each card shows:
- **Title** (e.g., "Acute Myocardial Infarction")
- **Category badge** (e.g., "cardiology")
- **Description** with clinical context
- **Tags** (e.g., Emergency, Critical Care)
- **Last updated** date

### Filtering
1. **By Category**: Click sidebar categories
2. **By Search**: Use the filter input at top
3. **Combined**: Category + search work together

### Available Topics (Sample Data)
1. Acute Myocardial Infarction (Cardiology)
2. Type 2 Diabetes Mellitus (Endocrinology)
3. Stroke - Ischemic (Neurology)
4. Chronic Obstructive Pulmonary Disease (Respiratory)
5. Hypertension Management (Cardiology)
6. Acute Kidney Injury (Nephrology)
7. Community-Acquired Pneumonia (Infectious)
8. Gastroesophageal Reflux Disease (Gastroenterology)

## 📖 Topic Detail Page

### Access
- Click any topic card from library
- URL: `/topic/1` (example for AMI)

### Navigation
**Breadcrumb trail:**
Library / Cardiology / Acute Myocardial Infarction

**Action buttons:**
- 📌 Save
- 🔖 Bookmark
- 📤 Share

### Tabbed Content

#### 1️⃣ Overview Tab
- **Blue info box**: Definition
- **Epidemiology section**: 
  - Incidence statistics
  - Mortality rates
  - Risk factors list
- **Clinical Pearls box** (yellow): Important warnings

#### 2️⃣ Diagnosis Tab
- ECG findings
- Cardiac biomarkers
- Imaging studies
- **Diagnostic Algorithm** (green info box)

#### 3️⃣ Treatment Tab
- **Immediate Management**: First-line medications
- **Reperfusion Therapy**: PCI vs thrombolysis
- **Long-term Management**: Secondary prevention
- **Treatment Goals** (green box): Time targets

#### 4️⃣ Clinical Features Tab
- Symptoms list
- Physical examination findings
- Complications

### Related Topics
At bottom of page:
- Unstable Angina
- Heart Failure
- Cardiac Arrhythmias

## 🔐 Login Page

### Access
- Click "Log In" in header
- Click "Start Free Trial" button
- URL: `/login`

### Left Panel (Blue)
- Platform introduction
- Feature checklist with checkmarks
- Professional medical imagery

### Right Panel (White)
- Toggle between Sign In / Sign Up

### Sign In Form
- Email address field
- Password field
- Remember me checkbox
- Forgot password link
- Sign In button
- Divider with "OR"
- Google authentication button (UI only)
- Microsoft authentication button (UI only)

### Sign Up Form (Click "Sign Up")
- Full Name field
- Profession dropdown:
  - Physician
  - Medical Student
  - Nurse
  - Resident
  - Researcher
  - Other Healthcare Professional
- Email address field
- Password field
- Create Account button
- Social auth buttons

### Free Trial Banner
🎁 "Start your 30-day free trial - no credit card required"

## 🎨 Design Elements to Notice

### Color Scheme
- **Primary Blue**: #0066cc (Headers, buttons, links)
- **Secondary Green**: #00a67e (Success, checkmarks)
- **Backgrounds**: White and light gray (#f5f7fa)
- **Text**: Dark (#1a1a1a) to light (#999999)

### Typography
- **Font**: Inter (clean, professional)
- **Headings**: Bold, varied sizes
- **Body**: Easy-to-read 15-16px

### Interactive Elements
- **Hover effects**: Color changes, slight lifts
- **Transitions**: Smooth 0.2s animations
- **Shadows**: Subtle depth on cards
- **Border highlights**: Primary color on focus

### Responsive Behavior

#### Desktop (> 1024px)
- Full sidebar visible
- Multi-column grids
- All navigation visible
- Spacious layout

#### Tablet (768px - 1024px)
- Sidebar hidden on library
- 2-column grids
- Condensed navigation

#### Mobile (< 768px)
- Single column layouts
- Header search hidden
- Larger touch targets
- Stacked elements

## 🧪 Test Scenarios

### Search Flow
1. Home page → Type "heart" in hero search → See library filtered
2. Library page → Filter by "Cardiology" → Search "hypertension"

### Navigation Flow
1. Home → Click "Cardiology" specialty → See filtered library
2. Library → Click "AMI" topic → Read content → Click breadcrumb back

### Content Exploration
1. Topic page → Switch between all tabs
2. Read clinical pearls and warnings
3. Click related topics

### Authentication Flow
1. Click "Start Free Trial"
2. Fill sign-up form
3. Submit → Redirects to home (logged in state)
4. See user avatar in header
5. Click logout

## 💡 Key Highlights

### Medical Accuracy
- Realistic medical terminology
- Evidence-based structure
- Clinical guideline format
- Professional presentation

### User Experience
- Intuitive navigation
- Clear information hierarchy
- Consistent design patterns
- Professional aesthetics

### Technical Quality
- Modern React practices
- Clean component structure
- Responsive CSS
- Fast Vite build

## 🎯 Similar to AMBOSS

This platform mirrors AMBOSS features:
✅ Medical knowledge database
✅ Specialty-based organization
✅ Detailed topic pages
✅ Tabbed content structure
✅ Clinical pearls and warnings
✅ Professional medical interface
✅ Search and filter capabilities
✅ User authentication
✅ Responsive design
✅ Clean, modern UI

Enjoy exploring your medical learning platform! 🏥
