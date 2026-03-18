import React from "react";

const Difficulty = ({ question }) => {
  return (
    <span className={`difficulty ${question.difficulty}`}>
      {question.difficulty} : {question.points}
    </span>
  );
};

export default Difficulty;
