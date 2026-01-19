/**
 * FILE: core/page-manager.js
 * Core pagination engine - handles breaking content into pages
 */
const PageManager = {
  /**
   * Main pagination function
   * Takes editor content and splits it into pages based on height
   *
   * @param {HTMLElement} editor - The editor element with content to paginate
   * @param {number} pageHeight - Target height for each page
   * @returns {Array} Array of page elements
   */
  paginate(editor, pageHeight) {
    // Create temporary clone for measurements (non-destructive)
    const tempEditor = DOMUtils.createTempElement(editor, editor.offsetWidth);

    // Process content and create pages
    const pages = this.processContent(
      tempEditor,
      pageHeight,
      editor.offsetWidth
    );

    // Clean up temporary element
    DOMUtils.removeTempElement(tempEditor);

    return pages;
  },

  /**
   * Processes editor content and splits it into pages
   * Main algorithm that iterates through all child elements
   *
   * Flow:
   * 1. Create first page
   * 2. For each child element:
   *    a. Measure its height
   *    b. Check if it fits on current page
   *    c. If yes: add to current page
   *    d. If no: split (text) or move to next page (other elements)
   * 3. Return array of pages
   *
   * @param {HTMLElement} tempEditor - Temporary editor clone
   * @param {number} pageHeight - Target page height
   * @param {number} width - Editor width
   * @returns {Array} Array of page elements
   */
  processContent(tempEditor, pageHeight, width) {
    const pages = [];
    let currentPage = this.createPage(pageHeight);
    let accumulatedHeight = 0;
    const children = Array.from(tempEditor.childNodes);

    for (let i = 0; i < children.length; i++) {
      const child = children[i];

      // Skip empty text nodes (whitespace only)
      if (child.nodeType === Node.TEXT_NODE && !child.textContent.trim()) {
        continue;
      }

      // Measure how tall this element is
      const elementHeight = DOMUtils.measureElement(child, width);

      // Decision point: does element fit on current page?
      if (accumulatedHeight + elementHeight <= pageHeight) {
        // YES - Element fits on current page
        currentPage.appendChild(child.cloneNode(true));
        accumulatedHeight += elementHeight;
      } else {
        // NO - Element doesn't fit
        // Check if we can split it (text) or must move it whole (images, tables, etc.)

        if (DOMUtils.isTextOnlyElement(child)) {
          // Text element - can split word-by-word
          const splitResult = this.handleTextSplit(
            child,
            currentPage,
            pages,
            pageHeight,
            accumulatedHeight,
            width
          );
          currentPage = splitResult.currentPage;
          accumulatedHeight = splitResult.accumulatedHeight;
        } else {
          // Non-text element (image, table, list) - move entire element
          const moveResult = this.moveToNextPage(
            child,
            currentPage,
            pages,
            pageHeight,
            elementHeight
          );
          currentPage = moveResult.currentPage;
          accumulatedHeight = moveResult.accumulatedHeight;
        }
      }
    }

    // Add last page if it has content
    if (currentPage.childNodes.length > 0) {
      pages.push(currentPage);
    }

    return pages;
  },

  /**
   * Handles splitting a text element across multiple pages
   *
   * @param {HTMLElement} child - Text element to split
   * @param {HTMLElement} currentPage - Current page being filled
   * @param {Array} pages - Array of completed pages
   * @param {number} pageHeight - Target page height
   * @param {number} accumulatedHeight - Height used on current page
   * @param {number} width - Editor width
   * @returns {Object} Updated currentPage and accumulatedHeight
   */
  handleTextSplit(
    child,
    currentPage,
    pages,
    pageHeight,
    accumulatedHeight,
    width
  ) {
    const remainingSpace = pageHeight - accumulatedHeight;

    // Use TextSplitter to split the text element
    const splitResult = TextSplitter.splitTextElement(
      child,
      remainingSpace,
      pageHeight,
      width
    );

    // Add first part to current page (if it exists)
    if (splitResult.firstPart) {
      currentPage.appendChild(splitResult.firstPart);
    }

    // Current page is now full - save it and start new page
    pages.push(currentPage);
    currentPage = this.createPage(pageHeight);
    accumulatedHeight = 0;

    // Add remaining parts to new page(s)
    splitResult.remainingParts.forEach((part) => {
      currentPage.appendChild(part);
      accumulatedHeight += DOMUtils.measureElement(part, width);
    });

    return { currentPage, accumulatedHeight };
  },

  /**
   * Moves an entire element to the next page
   * Used for elements that cannot be split (images, tables, lists)
   *
   * @param {HTMLElement} child - Element to move
   * @param {HTMLElement} currentPage - Current page
   * @param {Array} pages - Array of completed pages
   * @param {number} pageHeight - Target page height
   * @param {number} elementHeight - Height of element being moved
   * @returns {Object} Updated currentPage and accumulatedHeight
   */
  moveToNextPage(child, currentPage, pages, pageHeight, elementHeight) {
    // Save current page if it has any content
    if (currentPage.childNodes.length > 0) {
      pages.push(currentPage);
    }

    // Create new page and add element to it
    currentPage = this.createPage(pageHeight);
    currentPage.appendChild(child.cloneNode(true));

    return {
      currentPage,
      accumulatedHeight: elementHeight,
    };
  },

  /**
   * Factory method to create a new page element
   *
   * @param {number} pageHeight - Minimum height of the page
   * @returns {HTMLElement} New page div element
   */
  createPage(pageHeight) {
    const page = document.createElement("div");
    page.className = "page";
    page.style.minHeight = pageHeight + "px";
    return page;
  },
};
