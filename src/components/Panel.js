import React from "react";
import QuestionTile from "./QuestionTile";

const Panel = ({ noOfQuestions, answers, questions, dispatch, index }) => {
  return (
    <div className="panel">
      <span>Question Panel</span>
      <div className="question-tiles">
        {Array.from({ length: noOfQuestions }).map((_, i) => (
          <QuestionTile
            index={i}
            answer={answers[i]}
            questions={questions}
            dispatch={dispatch}
            isCurrent={index === i}
            key={i}
          />
        ))}
      </div>
    </div>
  );
};

export default Panel;
