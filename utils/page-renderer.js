/**
 * FILE: ui/page-renderer.js
 * Handles rendering paginated content with visual elements
 */
const PageRenderer = {
  /**
   * Renders paginated pages into the editor
   * Adds page numbers and page break separators
   *
   * @param {HTMLElement} editor - The editor element
   * @param {Array} pages - Array of page elements to render
   */
  render(editor, pages) {
    editor.innerHTML = "";

    pages.forEach((page, index) => {
      // Add page number indicator
      const pageNum = document.createElement("div");
      pageNum.className = "page-number";
      pageNum.textContent = `Page ${index + 1} of ${pages.length}`;
      page.appendChild(pageNum);

      editor.appendChild(page);

      // Add visual page break separator (except after last page)
      if (index < pages.length - 1) {
        const pageBreak = document.createElement("div");
        pageBreak.className = "page-break";
        editor.appendChild(pageBreak);
      }
    });
  },
};
