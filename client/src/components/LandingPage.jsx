import IdeaForm from "./IdeaForm.jsx";

export default function LandingPage({ onSubmit, isLoading, errorMessage }) {
  return (
    <main className="page">
      <h1>buildcoach</h1>
      <p className="lead">Learn to build your own project, one step at a time.</p>
      <p>
        Tell us what you want to make. You get a plan split into small steps. Each step explains the idea
        first, so you understand it before you see any code. Then you type the code yourself and move on.
      </p>
      <p>You do the building. The coach just shows you the way.</p>

      <IdeaForm onSubmit={onSubmit} isLoading={isLoading} />

      {errorMessage && <p className="error">{errorMessage}</p>}
    </main>
  );
}
