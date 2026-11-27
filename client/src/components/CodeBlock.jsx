// Shows a piece of code in a box that keeps its spacing and scrolls sideways if it is long.
export default function CodeBlock({ code }) {
  return (
    <pre className="code">
      <code>{code}</code>
    </pre>
  );
}
