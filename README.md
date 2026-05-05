# Notes App - Dicoding Academy Submission

## 📝 Description
A modern, responsive notes application built with vanilla JavaScript and Web Components. This application allows users to create, view, archive, and delete notes with an intuitive user interface.

## ✨ Features

### Mandatory Features
- ✅ Display notes from provided dummy data
- ✅ Form to add new notes with title and body
- ✅ CSS Grid layout for note cards
- ✅ Three custom Web Components:
  - `<app-bar>` - Application header with custom title attribute
  - `<note-form>` - Note creation form with real-time validation
  - `<note-item>` - Individual note card with custom attributes

### Optional Features (Bonus)
- ✅ Attractive, modern design with gradient colors
- ✅ Real-time form validation with instant feedback
- ✅ Custom attributes on Web Components
- ✅ Fully responsive design for all devices

## 🎯 Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid, Flexbox, and CSS Variables
- **Vanilla JavaScript** - No frameworks or libraries
- **Web Components** - Custom Elements API

## 📁 Project Structure
```
notes-app/
├── index.html                 # Main HTML file
├── styles/
│   └── main.css              # All styles with responsive design
├── scripts/
│   ├── app.js                # Main application logic
│   └── components/
│       ├── app-bar.js        # App Bar Web Component
│       ├── note-form.js      # Note Form Web Component
│       └── note-item.js      # Note Item Web Component
└── submission/
    └── files/
        └── notes.js          # Dummy notes data
```

## 🚀 How to Run

1. Simply open `index.html` in a modern web browser
2. No build process or server required!
3. The app works directly in the browser

## 💡 Key Implementation Details

### Web Components
1. **App Bar Component** (`<app-bar>`)
   - Custom attribute: `app-title`
   - Displays application header with gradient background

2. **Note Form Component** (`<note-form>`)
   - Real-time validation for title and body fields
   - Minimum length requirements (3 chars for title, 10 for body)
   - Disabled submit button until valid input
   - Emits `note-submit` custom event

3. **Note Item Component** (`<note-item>`)
   - Custom attributes: `note-id`, `note-title`, `note-body`, `note-date`, `note-archived`
   - Displays note content with formatted date
   - Archive/Unarchive and Delete functionality
   - Emits `note-archive` and `note-delete` custom events

### CSS Grid Layout
- Responsive grid that adapts to screen size
- Auto-fills columns based on available space
- Minimum card width of 300px

### Real-time Validation
- Instant feedback as user types
- Visual error indicators
- Clear error messages
- Submit button state management

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible grid layout
- Optimized spacing for all devices

## 🎨 Design Highlights
- Modern gradient color scheme (#6C63FF primary)
- Smooth animations and transitions
- Card-based layout with hover effects
- Clean typography with proper hierarchy
- Consistent spacing and padding

## 📱 Browser Support
Works in all modern browsers that support:
- Web Components (Custom Elements)
- CSS Grid Layout
- ES6+ JavaScript features

## 📋 Submission Criteria Met

### Mandatory Criteria
1. ✅ Displays notes from dummy data
2. ✅ Form with title and body inputs
3. ✅ CSS Grid for layout
4. ✅ Three Web Components implemented

### Optional Criteria
1. ✅ Attractive, modern design
2. ✅ Real-time form validation
3. ✅ Custom attributes on Web Components
4. ✅ Responsive design

## 👨‍💻 Author
Built for Dicoding Academy Front-End Web Developer Learning Path

## 📄 License
This project is created for educational purposes as part of Dicoding Academy submission.
