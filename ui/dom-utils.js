/**
 * FILE: utils/dom-utils.js
 * DOM manipulation and measurement utilities
 */
const DOMUtils = {
  /**
   * Measures the height of an element without affecting the visible DOM
   * Creates a temporary invisible clone to get accurate measurements
   *
   * @param {HTMLElement} element - Element to measure
   * @param {number} width - Width constraint for measurement
   * @returns {number} Height in pixels
   */
  measureElement(element, width) {
    const tempDiv = document.createElement("div");
    tempDiv.appendChild(element.cloneNode(true));
    tempDiv.style.position = "absolute";
    tempDiv.style.visibility = "hidden";
    tempDiv.style.width = width + "px";
    tempDiv.style.left = "-9999px";
    document.body.appendChild(tempDiv);

    const height = tempDiv.offsetHeight;
    document.body.removeChild(tempDiv);

    return height;
  },

  /**
   * Creates a temporary clone of an element for measurements
   * Positioned off-screen to avoid visual disruption
   *
   * @param {HTMLElement} element - Element to clone
   * @param {number} width - Width for the clone
   * @returns {HTMLElement} Temporary element
   */
  createTempElement(element, width) {
    const temp = element.cloneNode(true);
    temp.style.position = "absolute";
    temp.style.visibility = "hidden";
    temp.style.width = width + "px";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    return temp;
  },

  /**
   * Safely removes a temporary element from DOM
   *
   * @param {HTMLElement} element - Element to remove
   */
  removeTempElement(element) {
    if (element && element.parentNode) {
      document.body.removeChild(element);
    }
  },

  /**
   * Checks if an element is a simple text container
   * Text-only elements can be split word-by-word
   *
   * @param {HTMLElement} element - Element to check
   * @returns {boolean} True if element contains only text (no images, tables, lists)
   */
  isTextOnlyElement(element) {
    if (element.nodeType !== Node.ELEMENT_NODE) return false;
    if (element.tagName !== "DIV" && element.tagName !== "P") return false;
    return !element.querySelector("img, table, ul, ol");
  },

  /**
   * Removes all page-related elements from the editor
   * This includes .page divs and .page-break divs
   * Used to restore original content before re-pagination
   *
   * @param {HTMLElement} editor - The editor element
   * @returns {HTMLElement} Cleaned editor clone
   */
  removePageStructure(editor) {
    const clone = editor.cloneNode(true);

    // Remove all page wrappers and extract their content
    const pages = clone.querySelectorAll(".page");
    pages.forEach((page) => {
      // Remove page number element
      const pageNum = page.querySelector(".page-number");
      if (pageNum) pageNum.remove();

      // Extract content from page wrapper
      const parent = page.parentNode;
      while (page.firstChild) {
        parent.insertBefore(page.firstChild, page);
      }
      parent.removeChild(page);
    });

    // Remove all page break separators
    const pageBreaks = clone.querySelectorAll(".page-break");
    pageBreaks.forEach((pb) => pb.remove());

    return clone;
  },
};
