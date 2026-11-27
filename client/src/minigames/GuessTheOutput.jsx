import { useState } from "react";
import HighlightedCode from "../components/HighlightedCode.jsx";
import { playSound } from "../sound/sounds.js";
import { pickRandomIndex } from "../utils/random.js";
import { guessQuestions } from "./guessQuestions.js";

// A tiny quiz: read the code, guess what it prints.
export default function GuessTheOutput() {
  const [questionIndex, setQuestionIndex] = useState(() => pickRandomIndex(guessQuestions));
  const [chosenIndex, setChosenIndex] = useState(null);
  const [score, setScore] = useState(0);

  const question = guessQuestions[questionIndex];
  const hasAnswered = chosenIndex !== null;
  const gotItRight = chosenIndex === question.answer;

  function handleChoice(index) {
    setChosenIndex(index);

    if (index === question.answer) {
      setScore(score + 1);
      playSound("catch");
    }
  }

  function handleNextQuestion() {
    setChosenIndex(null);
    setQuestionIndex((questionIndex + 1) % guessQuestions.length);
  }

  return (
    <div className="mini-game">
      <div className="mini-game-header">
        <h3>Guess the output</h3>
        <span className="mini-score">Right: {score}</span>
      </div>
      <p className="hint">What does this {question.language} code print?</p>

      <HighlightedCode code={question.code} />

      <div className="choices">
        {question.choices.map((choice, index) => (
          <button
            key={choice}
            type="button"
            className={choiceClassName(index, chosenIndex, question.answer)}
            onClick={() => handleChoice(index)}
            disabled={hasAnswered}
          >
            {choice}
          </button>
        ))}
      </div>

      {hasAnswered && (
        <div className="quiz-feedback pop-in">
          <p>
            <strong>{gotItRight ? "Yes, you got it!" : "Not quite, but now you know."}</strong> {question.explanation}
          </p>
          <button type="button" className="secondary" onClick={handleNextQuestion}>
            Next question
          </button>
        </div>
      )}
    </div>
  );
}

// After answering, the right choice turns green and a wrong pick turns red.
function choiceClassName(index, chosenIndex, answerIndex) {
  if (chosenIndex === null) {
    return "choice";
  }

  if (index === answerIndex) {
    return "choice correct";
  }

  if (index === chosenIndex) {
    return "choice wrong";
  }

  return "choice";
}
