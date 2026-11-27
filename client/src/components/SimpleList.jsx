// Shows a heading and a bullet list, or nothing if the list is missing or empty.
// The model might leave a list out, so we check before showing it.
export default function SimpleList({ heading, items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <>
      <h3>{heading}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
