import React from "react";

const QuestionTile = ({ index, questions, answer, dispatch, isCurrent }) => {
  const hasAnswered = answer !== null;
  const isCorrect = questions[index].answer === answer;

  return (
    <div
      className={`question-tile ${hasAnswered ? (isCorrect ? "correct-tile" : "wrong-tile") : "not-answered-tile"} ${isCurrent ? "current-tile" : ""}`}
      onClick={() => {
        dispatch({ type: "selectQuestionTile", payload: index });
      }}
    >
      {index + 1}
    </div>
  );
};

export default QuestionTile;
