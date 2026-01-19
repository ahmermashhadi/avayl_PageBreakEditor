/**
 * FILE: app.js
 * Main application controller - orchestrates all modules
 */
const App = {
  /**
   * Stores the original unpaginated content
   * This is saved once and reused for all subsequent paginations
   * Prevents "pagination of pagination" bugs
   */
  originalContent: null,

  /**
   * Main function called when user clicks "Set Height" button
   * Handles the complete pagination workflow
   */
  applyPageBreak() {

    /////////////// Step 1: Get the page height user wants /////////////////
    const pageHeightInput = document.getElementById("pageHeight");
    const pageHeight = parseInt(pageHeightInput.value);
    const editor = document.getElementById("editor");

    /////////////// Step 2: Validate (must be at least 100px) /////////////////
    if (!pageHeight || pageHeight < 100) {
      alert("Please enter a valid page height (minimum 100px)");
      return;
    }

    /////////////// Step 3: Handle saving/restoring original content /////////////////
    // CRITICAL: Save original content on first pagination
    // This ensures we always paginate from the original, clean content
    if (!this.originalContent) {
      this.originalContent = editor.cloneNode(true);
    } else {
      // Restore original content before re-paginating
      // This removes any existing page structure (.page divs, .page-break divs)
      const cleanContent = DOMUtils.removePageStructure(this.originalContent);
      editor.innerHTML = cleanContent.innerHTML;
    }

    /////////////// Step 4: Create pages /////////////////
    // Paginate the content
    const pages = PageManager.paginate(editor, pageHeight);

    /////////////// Step 5: Render pages in the editor /////////////////
    // Render paginated content
    PageRenderer.render(editor, pages);
  },
};
