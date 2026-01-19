# Page Break Editor

A rich text editor with intelligent page break functionality, similar to Microsoft Word's page view.

## 🎯 Overview

This application automatically splits content into pages based on a user-defined page height. When you type, delete, or modify content, pages automatically reflow in real-time.

## ✨ Features

- **Manual Pagination**: Set custom page height and paginate content
- **Text Splitting**: Intelligently splits paragraphs word-by-word across pages
- **Smart Remerging**: Changing page height cleanly re-paginates from original content
- **Visual Page Breaks**: Clear visual separators between pages
- **Page Numbering**: Shows "Page X of Y" on each page
- **Rich Content Support**: Images, tables, and lists (move to next page if don't fit)

## 📁 Project Structure

```
page-break-editor/
├── index.html              # Main HTML file
├── styles/
│   ├── reset.css          # Base CSS reset
│   ├── layout.css         # Container & layout styles
│   ├── toolbar.css        # Toolbar button styles
│   ├── editor.css         # Editor content styles
│   └── page.css           # Page & page-break styles
└── js/
    ├── utils/
    │   └── dom-utils.js   # DOM measurement utilities
    ├── core/
    │   ├── text-splitter.js    # Text splitting algorithm
    │   └── page-manager.js     # Pagination engine
    ├── ui/
    │   ├── toolbar.js          # Toolbar interactions
    │   └── page-renderer.js    # Page rendering
    └── app.js                   # Main application controller
```

## 🚀 Quick Start

1. Clone or download this repository
2. Open `index.html` in a web browser
3. Type content in the editor
4. Enter desired page height (e.g., 500)
5. Click "Set Height" button
6. Content splits into pages!

## 💡 How It Works

### Core Concept: Save Original & Remerge

The key to proper re-pagination is saving the original content once and always restoring it before re-paginating:

```javascript
// First time: Save original
if (!originalContent) {
    originalContent = editor.cloneNode(true);
}

// Subsequent times: Restore original before re-paginating
else {
    const clean = removePageStructure(originalContent);
    editor.innerHTML = clean.innerHTML;
}

// Always paginate from clean state
paginate(editor, pageHeight);
```

This prevents "pagination of pagination" bugs where pages get nested inside pages.

### Text Splitting Algorithm

Text paragraphs are split word-by-word:

1. Split text into words
2. Add words one at a time to invisible test element
3. Measure height after each word
4. When height exceeds limit, save current part and start new part
5. Continue until all words are processed

```javascript
// Simplified pseudocode
for (word of words) {
    testText = currentText + word;
    if (measureHeight(testText) <= pageHeight) {
        currentText = testText;
    } else {
        savePart(currentText);
        currentText = word; // Start new part
    }
}
```

## 🎨 Usage Examples

### Basic Pagination

```javascript
// User sets page height to 500px
const pageHeight = 500;

// Click "Set Height"
App.applyPageBreak();

// Content automatically splits into 500px pages
```

### Changing Page Height

```javascript
// First: Set to 500px → Creates 3 pages
// Then: Set to 1000px → Automatically remerges to 2 pages
// Then: Set to 300px → Automatically re-splits to 5 pages

// No manual intervention needed - always works correctly!
```

## 📚 Module Overview

### App.js - Main Controller
- Orchestrates entire pagination process
- Manages original content storage
- Triggers re-pagination on button click

### PageManager.js - Pagination Engine
- Iterates through all content elements
- Decides what fits on each page
- Routes elements to appropriate handlers

### TextSplitter.js - Text Algorithm
- Splits text paragraphs word-by-word
- Preserves formatting (bold, italic, etc.)
- Returns split results for page placement

### DOMUtils.js - Measurement Tools
- Measures element heights non-destructively
- Creates/removes temporary elements
- Cleans up page structure for remerging

### PageRenderer.js - Display
- Renders final pages with page numbers
- Adds visual page break separators
- Updates DOM with paginated content

### Toolbar.js - User Interactions
- Handles text formatting (bold, italic, underline)
- Inserts tables, lists, images
- Standard rich text editor features

## 🔑 Key Implementation Details

### Non-Destructive Measurement

Elements are measured using invisible, off-screen clones:

```javascript
// Create invisible element
temp.style.position = 'absolute';
temp.style.visibility = 'hidden';
temp.style.left = '-9999px';

// Add to DOM, measure, remove
document.body.appendChild(temp);
height = temp.offsetHeight;
document.body.removeChild(temp);
```

### Element Type Detection

Different elements are handled differently:

- **Text paragraphs**: Split word-by-word (✅ Fully implemented)
- **Images**: Move to next page if don't fit
- **Tables**: Move to next page (row-by-row splitting in pseudocode)
- **Lists**: Move to next page (item-by-item splitting in pseudocode)

## 🎯 What's Implemented

### ✅ Fully Working
- Text paragraph splitting with word-by-word granularity
- Clean remerging when page height changes
- Visual page breaks and page numbers
- Non-destructive measurements
- Image/table/list handling (move to next page)

### 📝 Pseudocode/Strategy Provided
- Table row-by-row splitting
- List item-by-item splitting with numbering
- Image scaling for oversized images
- Real-time pagination with MutationObserver

## 🛠️ Future Enhancements

1. **Real-Time Pagination**: Auto-paginate as user types using MutationObserver
2. **Table Splitting**: Split tables row-by-row with header repetition
3. **List Splitting**: Split lists maintaining sequential numbering
4. **Cursor Preservation**: Maintain cursor position after re-pagination
5. **Undo/Redo**: Support for undo/redo operations
6. **Print Functionality**: Print pages with proper page breaks

## 📖 Learn More

See the complete implementation guide and presentation materials in the project documentation for:
- Detailed algorithm explanations
- Visual diagrams and flowcharts
- Step-by-step function breakdowns
- Real-time pagination strategy
- Edge case handling

## 🤝 Contributing

This is a demonstration project. Feel free to:
- Fork and experiment
- Implement additional features
- Improve the algorithms
- Add new element type handlers

## 📄 License

Free to use and modify

## 🙏 Credits

Created as a technical demonstration of page break functionality in web-based rich text editors.

---

**Need help?** Check the inline code comments - every function is documented with JSDoc-style comments explaining what it does and why.