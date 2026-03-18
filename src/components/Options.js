import React from "react";

const Options = ({ question, answer, dispatch, review }) => {
  const checkOption = (i) => {
    const wrongClass = hasAnswered
      ? i === answer && answer !== question.answer
        ? " wrong "
        : ""
      : "";
    const rightClass = i === answer ? " answered " : "";
    const answeredClass =
      i === question.answer && hasAnswered ? " correct " : "";

    return wrongClass + rightClass + answeredClass;
  };

  const hasAnswered = answer !== null;

  return (
    <div className="options">
      {question.options.map((option, i) => (
        <button
          className={`option ${checkOption(i)}`}
          key={i}
          onClick={() =>
            dispatch({
              type: "newAnswer",
              payload: i,
            })
          }
          disabled={hasAnswered || review}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Options;
