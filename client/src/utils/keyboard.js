// Enter makes a new line in a text box, so Ctrl + Enter (Cmd + Enter on a Mac) sends the form instead.
export function submitOnCtrlEnter(event) {
  const isCtrlEnter = event.key === "Enter" && (event.ctrlKey || event.metaKey);

  if (isCtrlEnter) {
    event.preventDefault();
    event.currentTarget.requestSubmit();
  }
}
