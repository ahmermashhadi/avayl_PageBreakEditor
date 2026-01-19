/**
 * FILE: ui/toolbar.js
 * Handles toolbar button actions for text formatting and content insertion
 */
const EditorToolbar = {
  /**
   * Applies text formatting using execCommand
   *
   * @param {string} command - Format command (bold, italic, underline)
   */
  formatText(command) {
    document.execCommand(command, false, null);
  },

  /**
   * Inserts a 2x2 table into the editor at cursor position
   */
  insertTable() {
    const table = `
                    <table border="1" style="width: 100%; margin: 10px 0;">
                        <tr><td>Cell 1</td><td>Cell 2</td></tr>
                        <tr><td>Cell 3</td><td>Cell 4</td></tr>
                    </table>
                `;
    document.execCommand("insertHTML", false, table);
  },

  /**
   * Inserts a list (ordered or unordered) at cursor position
   *
   * @param {string} type - List type ('ul' for bullets, 'ol' for numbers)
   */
  insertList(type) {
    const selection = window.getSelection();
    const range = selection.getRangeAt(0);

    const list = document.createElement(type);
    const listItem = document.createElement("li");
    listItem.textContent = "List item";
    list.appendChild(listItem);

    range.deleteContents();
    range.insertNode(list);

    // Create another list item and set focus to it
    const newItem = document.createElement("li");
    newItem.appendChild(document.createElement("br"));
    list.appendChild(newItem);

    // Move cursor to new list item
    const newRange = document.createRange();
    newRange.setStart(newItem, 0);
    newRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(newRange);
  },

  /**
   * Prompts user for image URL and inserts image into editor
   */
  insertImage() {
    const imageUrl = prompt("Please enter the image URL:");
    if (imageUrl) {
      const img = `<img src="${imageUrl}" alt="Inserted image" style="max-width: 100%; height: auto;">`;
      document.execCommand("insertHTML", false, img);
    }
  },
};
