import React from "react";

const Progress = ({ noOfQuestions, points, maxPoints, attemptedQuestions }) => {
  return (
    <div className="progress">
      <progress max={noOfQuestions} value={attemptedQuestions}></progress>

      <p className="progress-question">
        Question <strong>{attemptedQuestions}</strong>/ {noOfQuestions}
      </p>

      <p className="progress-points">
        Points <strong>{points}</strong>/ {maxPoints}
      </p>
    </div>
  );
};

export default Progress;
