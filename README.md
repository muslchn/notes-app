# Notes App v2 📝

A modern, responsive notes application built with vanilla JavaScript, Web Components, and integrated with RESTful API. Features webpack module bundling, real-time validation, and smooth animations.

![Notes App Screenshot](submission_v2/images/rating-default-5.png)

## ✨ Features

### Core Functionality
- **📋 View Notes**: Browse all your notes from cloud storage in a beautiful card-based layout
- **➕ Add Notes**: Create new notes with title and content through an intuitive form
- **📦 Archive Notes**: Archive important notes to keep them organized (Optional Feature)
- **🗑️ Delete Notes**: Remove notes you no longer need with confirmation
- **⚡ Real-time Validation**: Get instant feedback while filling out the form

### Technical Highlights
- **🌐 RESTful API Integration**: Full integration with Dicoding Notes API for persistent cloud storage
- **🧩 Web Components**: Built with 4 custom elements for modular, reusable UI
- **📦 Webpack Module Bundler**: Modern build system with html-webpack-plugin
- **🔄 Fetch API**: Asynchronous data fetching with proper error handling
- **⏳ Loading Indicators**: Visual feedback during API operations
- **❌ Error Handling**: User-friendly error messages for network failures (Optional Feature)
- **✨ Smooth Animations**: CSS transitions and spinner animations for better UX (Optional Feature)
- **🎨 Prettier Code Formatter**: Consistent code style across the project (Optional Feature)
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **🎯 Custom Attributes**: Leverages Web Component attributes for dynamic rendering

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download** this repository
```bash
git clone <repository-url>
cd notes-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run start-dev
```

The app will automatically open in your browser at `http://localhost:3000`

### Production Build

To create a production-ready build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Code Formatting

Format all source code using Prettier:
```bash
npm run format
```

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling with Grid, Flexbox, Variables, and Animations |
| **JavaScript ES6+** | Application logic and interactivity |
| **Web Components API** | Custom Elements and Shadow DOM |
| **Fetch API** | HTTP requests to RESTful API |
| **Webpack 5** | Module bundler and build tool |
| **html-webpack-plugin** | HTML template processing |
| **Prettier** | Code formatting |
| **Dicoding Notes API** | Backend RESTful API service |

**No JavaScript frameworks** - Pure vanilla JavaScript with modern tooling!

## 💡 Usage Guide

### Adding a New Note
1. Fill in the **Title** field (minimum 3 characters)
2. Write your note content in the **Content** area (minimum 10 characters)
3. Click **"Add Note"** button
4. Your note is saved to the cloud and appears instantly

### Managing Notes
- **Archive**: Click the "Archive" button on any note to move it to archived status
- **Unarchive**: Click "Unarchive" on an archived note to restore it
- **Delete**: Click "Delete" and confirm to permanently remove a note from the cloud

### Form Validation
The form provides real-time validation:
- ✅ Green border: Valid input
- ❌ Red border + error message: Invalid input
- 🔘 Submit button disabled until all fields are valid

### Loading States
- Spinner appears during all API operations (loading, creating, archiving, deleting)
- Clear loading messages indicate current operation

### Error Handling
- Alert dialogs show user-friendly error messages
- Network failures are caught and displayed appropriately
- Console logs provide technical details for debugging

## 🏗️ Architecture

### Project Structure

```
notes-app/
├── src/                      # Source code
│   ├── index.js             # Webpack entry point
│   ├── scripts/             # JavaScript modules
│   │   ├── api/             # API services
│   │   │   └── notes-api.js # Notes API service class
│   │   ├── components/      # Web Components
│   │   │   ├── app-bar.js   # Header component
│   │   │   ├── note-form.js # Form component
│   │   │   ├── note-item.js # Note card component
│   │   │   └── loading-indicator.js # Loading spinner component
│   │   └── app.js           # Main application controller
│   └── styles/              # CSS files
│       └── main.css         # All styles and responsive design
├── public/                   # Static assets
│   └── index.html           # HTML template
├── dist/                     # Production build output (generated)
├── webpack.config.js        # Webpack configuration
├── package.json             # Project dependencies and scripts
├── .prettierrc              # Prettier configuration
├── .prettierignore          # Prettier ignore rules
├── .gitignore               # Git ignore rules
└── README.md                # This documentation file
```

### Web Components

This application uses four custom Web Components:

#### 1. `<app-bar>` - Application Header
Displays the app title with a customizable attribute.

```html
<app-bar app-title="My Notes"></app-bar>
```

**Custom Attributes:**
- `app-title`: Sets the displayed title (default: "Notes App")

#### 2. `<note-form>` - Note Creation Form
Provides a validated form for creating new notes.

```html
<note-form></note-form>
```

**Features:**
- Real-time input validation
- Visual error feedback
- Custom event emission (`note-submit`)

**Events:**
- `note-submit`: Fired when a valid note is submitted
  - Detail: `{ id, title, body, createdAt, archived }`

#### 3. `<note-item>` - Note Card Display
Renders individual note cards with actions.

```html
<note-item 
  note-id="abc123"
  note-title="Meeting Notes"
  note-body="Discuss project timeline..."
  note-date="2024-01-15T10:30:00.000Z"
  note-archived="false">
</note-item>
```

**Custom Attributes:**
- `note-id`: Unique identifier for the note
- `note-title`: The note's title
- `note-body`: The note's content
- `note-date`: ISO 8601 timestamp of creation
- `note-archived`: Boolean string ("true" or "false")

**Events:**
- `note-archive`: Fired when archive/unarchive button is clicked
  - Detail: `{ id }`
- `note-delete`: Fired when delete button is clicked
  - Detail: `{ id }`

#### 4. `<loading-indicator>` - Loading Spinner
Displays animated loading indicator during API operations.

```html
<loading-indicator message="Loading..."></loading-indicator>
```

**Custom Attributes:**
- `message`: Loading message text (default: "Loading...")

### Application Flow

```
User Input → Form Validation → Custom Event → App Controller → API Request → Update State → Re-render
```

### API Integration

The app integrates with **Dicoding Notes API** (`https://notes-api.dicoding.dev/v2`):

**API Endpoints Used:**
- `GET /notes` - Fetch all non-archived notes
- `GET /notes/archived` - Fetch archived notes
- `POST /notes` - Create a new note
- `DELETE /notes/{id}` - Delete a note
- `POST /notes/{id}/archive` - Archive a note
- `POST /notes/{id}/unarchive` - Unarchive a note

**Implementation:**
- Uses native Fetch API for HTTP requests
- Proper error handling with try-catch blocks
- Loading states managed throughout async operations
- JSON response parsing and validation

## 🎨 Design System

### Color Palette
- **Primary**: `#6C63FF` (Purple gradient)
- **Secondary**: `#FF6584` (Pink accent)
- **Success**: `#48BB78` (Green for archive)
- **Error**: `#F56565` (Red for errors/delete)
- **Warning**: `#ED8936` (Orange for archived state)
- **Background**: `#F8F9FA` (Light gray)
- **Text Primary**: `#2D3748` (Dark gray)
- **Text Secondary**: `#718096` (Medium gray)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Headings**: Bold weight (700)
- **Body**: Regular weight (400)
- **Line Height**: 1.6 for optimal readability

### Spacing & Layout
- **Grid Gap**: 1.5rem between note cards
- **Card Padding**: 1.5rem internal spacing
- **Section Margins**: 2-3rem vertical spacing
- **Border Radius**: 8-16px for rounded corners

### Animations
- **Spinner**: Continuous rotation animation (0.8s linear infinite)
- **Cards**: Hover lift effect with shadow transition
- **Buttons**: Scale and shadow transitions on hover
- **Form Inputs**: Border color and box-shadow transitions

### Breakpoints
- **Desktop**: > 768px (multi-column grid)
- **Tablet**: ≤ 768px (adjusted spacing)
- **Mobile**: ≤ 480px (single column, compact layout)

## 📱 Responsive Behavior

| Device | Grid Columns | Features |
|--------|--------------|----------|
| Desktop (>768px) | Auto-fill (min 300px) | Full layout with hover effects |
| Tablet (≤768px) | 1-2 columns | Adjusted padding and font sizes |
| Mobile (≤480px) | 1 column | Compact cards, touch-friendly buttons |

## ♿ Accessibility

- ✅ Semantic HTML5 elements
- ✅ Proper heading hierarchy
- ✅ Form labels associated with inputs
- ✅ Keyboard navigable interface
- ✅ Focus indicators on interactive elements
- ✅ Sufficient color contrast ratios
- ✅ Descriptive button text
- ✅ ARIA-friendly Web Components

## 🧪 Testing Scenarios

Test the following scenarios:

1. **API Integration**
   - Load notes from cloud storage
   - Create new note and verify persistence
   - Archive/unarchive notes
   - Delete notes permanently
   - Test with slow/poor internet connection

2. **Form Validation**
   - Try submitting empty form
   - Enter title < 3 characters
   - Enter content < 10 characters
   - Fill both fields correctly

3. **Loading States**
   - Observe spinner during initial load
   - Check loading message during create/archive/delete
   - Verify spinner hides after operation

4. **Error Handling**
   - Disconnect internet and try operations
   - Verify error messages appear
   - Check console for error logs

5. **Responsive Design**
   - Resize browser window
   - Test on different devices
   - Verify grid adapts properly

6. **Code Quality**
   - Run `npm run format` to verify Prettier works
   - Check all files follow consistent style
   - Verify .prettierrc configuration

## 📊 Submission Criteria

### ✅ Mandatory Criteria (All Met)
1. **Maintain Previous Submission Criteria**: All v1 requirements preserved
2. **RESTful API Integration**: Full integration with Dicoding Notes API as data source
3. **Webpack Module Bundler**: 
   - html-webpack-plugin configured
   - Development mode with `npm run start-dev`
   - Production build with `npm run build`
4. **Fetch API**: Native Fetch API used for all HTTP requests
5. **Loading Indicators**: Animated spinner shown during all API operations

### ✅ Optional Criteria (All Met - Rating 5 ⭐⭐⭐⭐⭐)
1. **Archive Feature**: Complete archive/unarchive functionality via API
2. **Error Feedback**: User-friendly error messages using alert() for network failures
3. **Smooth Animations**: CSS transitions, hover effects, and spinner animations
4. **Prettier Code Formatter**: 
   - Configured with .prettierrc
   - Format script in package.json
   - All code consistently formatted

## 🌐 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 67+ | ✅ Fully Supported |
| Firefox | 63+ | ✅ Fully Supported |
| Safari | 10.1+ | ✅ Fully Supported |
| Edge | 79+ | ✅ Fully Supported |
| Opera | 54+ | ✅ Fully Supported |

**Required Features:**
- Custom Elements v1
- Shadow DOM v1
- CSS Grid Layout
- Fetch API
- ES6+ JavaScript (classes, arrow functions, template literals, async/await)
- Webpack 5 compatibility

## 🔧 Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run start-dev` | Start development server with hot reload |
| `npm run build` | Create production build in dist/ folder |
| `npm run format` | Format all source code with Prettier |

### Adding New Features
1. Create new module in appropriate `src/` subdirectory
2. Import in `src/index.js` entry point
3. Webpack handles bundling automatically
4. Use custom elements in HTML template

### Modifying Styles
- Edit `src/styles/main.css`
- Use CSS variables in `:root` for consistency
- Follow mobile-first media query pattern
- Webpack processes CSS through css-loader and style-loader

### Debugging
- Check browser console for errors
- Inspect Web Components in DevTools
- Monitor network requests in Network tab
- Review webpack build output for warnings

## 📝 License

This project was created for educational purposes as part of the Dicoding Academy Front-End Web Developer Learning Path submission.

## 👨‍💻 Author

Built with ❤️ for Dicoding Academy submission v2

---

**Happy Note-Taking! 🎉**
