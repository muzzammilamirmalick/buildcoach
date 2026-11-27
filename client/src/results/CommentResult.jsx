import CodeBlock from "../components/CodeBlock.jsx";
import CopyButton from "../components/CopyButton.jsx";

// Shows the reply from CommentPrompt.txt: the commented code, with a copy button.
export default function CommentResult({ reply }) {
  return (
    <section className="result">
      <h2>Your code with comments{reply.language ? ` (${reply.language})` : ""}</h2>
      <p>Read through the comments before you copy it. They are there to help you understand it.</p>
      <CodeBlock code={reply.commented_code} />
      <CopyButton text={reply.commented_code} />
    </section>
  );
}
