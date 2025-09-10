# Mini CRM for Sales Teams

A full-stack CRM application built with Next.js, featuring authentication, role-based access control, and CRUD operations for leads and opportunities.

## 🎯 Project Structure

```
Mini-CRM/
├── 📁 components/                  # React Components
│   └── Layout.js                  # Main layout with navbar
├── 📁 context/                    # React Context  
│   └── AuthContext.js             # Authentication context
├── 📁 styles/                     # CSS Styles
│   └── globals.css               # Global styles
├── 📁 backend/                    # Backend Code (Organized)
│   └── 📁 lib/                    # Backend Utilities
│       ├── auth.js               # Authentication utilities
│       └── db.js                 # Database utilities
├── 📁 pages/                      # Next.js Pages (Required)
│   ├── 📁 api/                    # API Routes
│   │   ├── auth/login.js         # Login endpoint
│   │   ├── leads/                # Lead endpoints
│   │   └── opportunities/        # Opportunity endpoints
│   ├── _app.js                   # Main app wrapper
│   ├── _document.js              # Document configuration
│   ├── index.js                  # Landing page
│   ├── auth.js                   # Authentication page
│   ├── leads.js                  # Leads management
│   ├── opportunities.js          # Opportunities management
│   └── login.js                  # Login redirect
├── 📄 db.json                     # JSON Database
├── 📄 package.json                # Dependencies & Scripts
├── 📄 next.config.js              # Next.js Configuration
└── 📄 README.md                   # Documentation
```

## ✨ Features

### 🔐 Core Functionality
- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Roles**: 
  - Sales Rep: Manage own leads and opportunities
  - Sales Manager: View all team data
- **Lead Management**: Create, read, update, delete leads
- **Opportunity Management**: Create, read, update, delete opportunities
- **Lead Conversion**: Convert leads to opportunities with one click
- **Role-based Data Filtering**: Reps see only their data, managers see all

### 🎨 UI/UX Enhancements
- **Beautiful Landing Page**: Hero section, features, stats, and call-to-action
- **Professional Navbar**: Gradient design with logo, navigation, and profile section
- **Modern Button Styles**: Gradient buttons with hover effects and animations
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Clean Auth Pages**: Tabbed interface for sign in/sign up with demo accounts
- **Functional Navigation**: Home button, proper routing, and logout functionality

## 🛠️ Tech Stack

- **Frontend**: Next.js (React 18, JavaScript)
- **Backend**: Next.js API Routes
- **Database**: JSON file (db.json)
- **Authentication**: JWT with bcryptjs
- **Styling**: Modern CSS with gradients and animations
- **Responsive Design**: Mobile-first CSS with comprehensive breakpoints
- **Icons**: Emoji-based icons for clean design
- **Mobile UX**: Touch-optimized interactions and navigation

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

4. **Explore the features**:
   - View the beautiful landing page
   - Click "Sign In" to access the authentication page
   - Use demo accounts to test the functionality
   - Navigate between Leads and Opportunities
   - Test the lead conversion feature

## 🔑 Demo Accounts

The application comes with pre-configured demo accounts:

- **Sales Rep**: 
  - Email: `alice@acme.com`
  - Password: `password`
  - Can manage own leads and opportunities only

- **Sales Manager**: 
  - Email: `bob@acme.com`
  - Password: `password`
  - Can view and manage all leads and opportunities from the team

> 💡 **Tip**: Use the quick-fill buttons on the auth page to automatically populate these credentials!

## 🎯 Key Features Walkthrough

### 🏠 Landing Page
- Professional hero section with call-to-action
- Feature showcase with icons and descriptions
- Statistics section with impressive numbers
- Final call-to-action to drive conversions
- **Fully responsive** design for all devices

### 🔐 Authentication
- Clean tabbed interface for sign in/sign up
- Demo account quick-fill buttons
- Proper error handling and loading states
- Automatic redirect after successful login
- **Mobile-optimized** forms and layouts

### 🧭 Dashboard Navigation
- Logo click → Home page (if not logged in) or Leads (if logged in)
- Home button → Always goes to landing page
- Leads/Opportunities → Main functionality
- Profile section → Shows user info and logout
- **Mobile hamburger menu** with slide-out navigation

### 👤 Profile Management
- View and edit user profile information
- Change password with security validation
- Role-based permissions display
- **Clickable profile avatar** for easy access
- **Mobile-friendly** profile forms

### 📋 Lead Management
- Create, read, update, delete leads
- Convert leads to opportunities
- Role-based filtering (reps see own, managers see all)
- Modal forms for clean data entry
- **Responsive tables** with horizontal scroll on mobile

### 🎯 Opportunity Management
- Track opportunities through sales pipeline
- Update stages with dropdown selection
- Value tracking for revenue forecasting
- Linked to original leads for context
- **Touch-friendly** controls for mobile devices

## 📱 Responsive Design Features

### 🎨 **Mobile-First Design**
- **320px - 480px**: Optimized for small mobile devices
- **481px - 768px**: Enhanced for large mobile and small tablets
- **769px - 1024px**: Tablet-optimized layouts
- **1025px+**: Full desktop experience

### 📱 **Mobile Navigation**
- **Hamburger Menu**: Slide-out navigation with smooth animations
- **Touch Targets**: Minimum 44px for better touch interaction
- **Profile Integration**: User info and avatar in mobile menu
- **Gesture Support**: Tap outside to close menu

### 📊 **Responsive Tables**
- **Horizontal Scroll**: Tables scroll smoothly on mobile
- **Custom Scrollbars**: Styled scrollbars for better UX
- **Touch Scrolling**: Optimized for touch devices
- **Data Preservation**: All data accessible on any screen size

### 🎯 **Device Compatibility**
- ✅ **iPhones** (all models including SE to Pro Max)
- ✅ **Android Phones** (all screen sizes)
- ✅ **iPads** (Mini to Pro)
- ✅ **Android Tablets**
- ✅ **Laptops** (all screen sizes)
- ✅ **Desktop Computers**
- ✅ **Ultra-wide Monitors**

### 🎨 **Mobile-First Design**
- **320px - 480px**: Optimized for small mobile devices
- **481px - 768px**: Enhanced for large mobile and small tablets
- **769px - 1024px**: Tablet-optimized layouts
- **1025px+**: Full desktop experience

### 📱 **Mobile Navigation**
- **Hamburger Menu**: Slide-out navigation with smooth animations
- **Touch Targets**: Minimum 44px for better touch interaction
- **Profile Integration**: User info and avatar in mobile menu
- **Gesture Support**: Tap outside to close menu

### 📊 **Responsive Tables**
- **Horizontal Scroll**: Tables scroll smoothly on mobile
- **Custom Scrollbars**: Styled scrollbars for better UX
- **Touch Scrolling**: Optimized for touch devices
- **Data Preservation**: All data accessible on any screen size

### 🎯 **Device Compatibility**
- ✅ **iPhones** (all models including SE to Pro Max)
- ✅ **Android Phones** (all screen sizes)
- ✅ **iPads** (Mini to Pro)
- ✅ **Android Tablets**
- ✅ **Laptops** (all screen sizes)
- ✅ **Desktop Computers**
- ✅ **Ultra-wide Monitors**

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Leads
- `GET /api/leads` - Get leads (filtered by role)
- `POST /api/leads` - Create new lead
- `PUT /api/leads/[id]` - Update lead
- `DELETE /api/leads/[id]` - Delete lead
- `POST /api/leads/[id]/convert` - Convert lead to opportunity

### Opportunities
- `GET /api/opportunities` - Get opportunities (filtered by role)
- `POST /api/opportunities` - Create new opportunity
- `PUT /api/opportunities/[id]` - Update opportunity
- `DELETE /api/opportunities/[id]` - Delete opportunity

## Core Workflows

1. **Login**: Users authenticate with email/password to receive JWT token
2. **Lead Management**: Sales reps can create, edit, and delete their leads
3. **Lead Conversion**: Convert qualified leads into opportunities
4. **Opportunity Management**: Track and update opportunity stages
5. **Role-based Access**: Managers see all data, reps see only their own

## Data Models

### User
```json
{
  "id": "u123",
  "name": "Alice Rep",
  "email": "alice@acme.com",
  "password": "hashed_password",
  "role": "rep"
}
```

### Lead
```json
{
  "id": "l001",
  "name": "John Prospect",
  "email": "john@prospect.com",
  "phone": "555-0101",
  "status": "New",
  "ownerId": "u123"
}
```

### Opportunity
```json
{
  "id": "o001",
  "title": "John Prospect - Opportunity",
  "value": 5000,
  "stage": "Discovery",
  "ownerId": "u123",
  "leadId": "l001"
}
```

## Development Notes

- The application uses a simple JSON file for data persistence
- Passwords are hashed using bcryptjs
- JWT tokens expire after 24 hours
- Role-based access is enforced at both API and UI levels
- The UI is responsive and includes modal forms for data entry

## Future Enhancements

- Dashboard with analytics
- Admin role for user management
- Database migration to MongoDB
- Email notifications
- Advanced filtering and search
- Export functionality