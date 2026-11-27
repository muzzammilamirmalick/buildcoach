import CodeBlock from "../components/CodeBlock.jsx";

// Shows the reply from CommentPrompt.txt: the commented code, with a copy button.
export default function CommentResult({ reply }) {
  return (
    <section className="result">
      <h2>📝 Your code, with notes</h2>
      <p>Have a read through the comments before you copy it. They are there to help you understand it.</p>
      <CodeBlock code={reply.commented_code} label={reply.language || "Code"} />
    </section>
  );
}
