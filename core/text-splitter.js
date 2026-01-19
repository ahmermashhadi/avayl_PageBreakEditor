/**
 * FILE: core/text-splitter.js
 * Handles splitting text elements across pages
 */
const TextSplitter = {
  /**
   * Splits a text element to fit within page constraints
   * Uses word-by-word measurement to determine optimal split points
   *
   * Algorithm:
   * 1. Split text into words
   * 2. Create temporary measurement element
   * 3. Add words one by one, measuring height after each addition
   * 4. When height exceeds limit, save current part and start new part
   * 5. Continue until all words are processed
   *
   * @param {HTMLElement} element - The text element to split
   * @param {number} remainingHeight - Space available on current page
   * @param {number} pageHeight - Total page height for subsequent pages
   * @param {number} width - Width for text measurement
   * @returns {Object} Object containing firstPart and remainingParts arrays
   */
  splitTextElement(element, remainingHeight, pageHeight, width) {
    const text = element.textContent;
    const words = text.split(" ");

    const result = {
      firstPart: null,
      remainingParts: [],
    };

    // Early return for empty text
    if (!text.trim()) return result;

    // Create measurement element - invisible clone to test text height
    const testDiv = DOMUtils.createTempElement(element, width);

    let currentText = "";
    let isFirstPart = true;
    let targetHeight = remainingHeight;

    // Process words one by one
    for (let i = 0; i < words.length; i++) {
      // Build test string with current word added
      const testText = currentText + (currentText ? " " : "") + words[i];
      testDiv.textContent = testText;
      const newHeight = testDiv.offsetHeight;

      // Check if adding this word exceeds height limit
      if (newHeight <= targetHeight || currentText === "") {
        // Word fits - add it to current text
        currentText = testText;
      } else {
        // Word doesn't fit - save current part and start new one
        if (currentText) {
          const part = element.cloneNode(false); // Clone without children
          part.textContent = currentText;

          if (isFirstPart) {
            result.firstPart = part;
            isFirstPart = false;
            targetHeight = pageHeight; // Subsequent pages use full page height
          } else {
            result.remainingParts.push(part);
          }
        }

        // Start new part with current word
        currentText = words[i];
        testDiv.textContent = currentText;
      }
    }

    // Add final remaining text
    if (currentText) {
      const part = element.cloneNode(false);
      part.textContent = currentText;

      if (isFirstPart) {
        result.firstPart = part;
      } else {
        result.remainingParts.push(part);
      }
    }

    DOMUtils.removeTempElement(testDiv);
    return result;
  },
};
