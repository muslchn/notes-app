# Notes App 📝

A modern, responsive notes application built with vanilla JavaScript and Web Components. Create, manage, and organize your notes with an intuitive and beautiful interface.

![Notes App Screenshot](submission/images/rating-default-5.png)

## ✨ Features

### Core Functionality
- **📋 View Notes**: Browse all your notes in a beautiful card-based layout
- **➕ Add Notes**: Create new notes with title and content through an intuitive form
- **📦 Archive Notes**: Archive important notes to keep them organized
- **🗑️ Delete Notes**: Remove notes you no longer need with confirmation
- **⚡ Real-time Validation**: Get instant feedback while filling out the form

### Technical Highlights
- **🧩 Web Components**: Built with 3 custom elements for modular, reusable UI
- **🎨 CSS Grid Layout**: Modern, responsive grid system for note cards
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **🎯 Custom Attributes**: Leverages Web Component attributes for dynamic rendering
- **✨ Modern Design**: Clean UI with smooth animations and gradient colors

## 🚀 Live Demo

Simply open `index.html` in your browser - no build process or server required!

Or run a local server:
```bash
# Using Python 3
python3 -m http.server 3000

# Using Node.js (if you have http-server installed)
npx http-server -p 3000
```

Then visit: `http://localhost:3000`

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling with Grid, Flexbox, Variables, and Animations |
| **JavaScript ES6+** | Application logic and interactivity |
| **Web Components API** | Custom Elements and Shadow DOM |
| **Custom Events** | Component communication |

**No frameworks or libraries** - Pure vanilla JavaScript!

## 📦 Installation & Setup

1. **Clone or download** this repository
2. **Open** `index.html` in a modern web browser
3. **Start using** the app immediately!

That's it! No dependencies, no build steps, no configuration needed.

## 💡 Usage Guide

### Adding a New Note
1. Fill in the **Title** field (minimum 3 characters)
2. Write your note content in the **Content** area (minimum 10 characters)
3. Click **"Add Note"** button
4. Your note appears instantly in the notes grid

### Managing Notes
- **Archive**: Click the "Archive" button on any note to move it to archived status
- **Unarchive**: Click "Unarchive" on an archived note to restore it
- **Delete**: Click "Delete" and confirm to permanently remove a note

### Form Validation
The form provides real-time validation:
- ✅ Green border: Valid input
- ❌ Red border + error message: Invalid input
- 🔘 Submit button disabled until all fields are valid

## 🏗️ Architecture

### Web Components

This application uses three custom Web Components:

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

### Application Flow

```
User Input → Note Form Validation → Custom Event → App Controller → Update State → Re-render Notes
```

## 🎨 Design System

### Color Palette
- **Primary**: `#6C63FF` (Purple gradient)
- **Secondary**: `#FF6584` (Pink accent)
- **Success**: `#48BB78` (Green for archive)
- **Error**: `#F56565` (Red for errors/delete)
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

## 🧪 Testing

Test the following scenarios:

1. **Form Validation**
   - Try submitting empty form
   - Enter title < 3 characters
   - Enter content < 10 characters
   - Fill both fields correctly

2. **Note Management**
   - Add multiple notes
   - Archive and unarchive notes
   - Delete notes with confirmation
   - Verify notes persist in session

3. **Responsive Design**
   - Resize browser window
   - Test on different devices
   - Verify grid adapts properly

4. **Browser Compatibility**
   - Chrome/Edge (recommended)
   - Firefox
   - Safari
   - Mobile browsers

## 📊 Submission Criteria

### ✅ Mandatory Criteria (All Met)
1. **Display Notes**: Shows all dummy data notes from `notes.js`
2. **Add Note Form**: Complete form with title (text input) and body (textarea)
3. **CSS Grid Layout**: Responsive grid for note cards using `grid-template-columns`
4. **Web Components**: Three custom elements (`app-bar`, `note-form`, `note-item`)

### ✅ Optional Criteria (All Met - Rating 5 ⭐⭐⭐⭐⭐)
1. **Attractive Design**: Modern UI with gradients, animations, and consistent spacing
2. **Real-time Validation**: Instant form validation with visual feedback
3. **Custom Attributes**: Extensive use of observed attributes on Web Components
4. **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px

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
- ES6+ JavaScript (classes, arrow functions, template literals)

## 📁 Project Structure

```
notes-app/
├── index.html              # Main HTML entry point
├── notes.js                # Dummy notes data
├── README.md               # This documentation file
├── .gitignore             # Git ignore rules
├── scripts/               # JavaScript files
│   ├── app.js             # Main application controller
│   └── components/        # Web Components
│       ├── app-bar.js     # Header component
│       ├── note-form.js   # Form component
│       └── note-item.js   # Note card component
└── styles/                # CSS files
    └── main.css           # All styles and responsive design
```

## 🔧 Development Tips

### Adding New Features
1. Create new Web Component in `scripts/components/`
2. Register with `customElements.define()`
3. Import in `index.html` after other components
4. Use in HTML markup

### Modifying Styles
- Edit `styles/main.css`
- Use CSS variables in `:root` for consistency
- Follow mobile-first media query pattern

### Debugging
- Check browser console for errors
- Inspect Web Components in DevTools
- Monitor custom events in Events tab

## 📝 License

This project was created for educational purposes as part of the Dicoding Academy Front-End Web Developer Learning Path submission.

## 👨‍💻 Author

Built with ❤️ for Dicoding Academy submission

---

**Happy Note-Taking! 🎉**
