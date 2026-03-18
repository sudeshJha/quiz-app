import React from "react";
import Options from "./Options";
import Difficulty from "./Difficulty";

const Question = ({
  question,
  index,
  dispatch,
  noOfQuestions,
  answers,
  review,
}) => {
  return (
    <>
      <div className="question">
        <Difficulty question={question} />
        <p>
          Q{index + 1}. {question.question}
        </p>
        <Options
          question={question}
          answer={answers[index]}
          dispatch={dispatch}
          review={review}
        />
      </div>

      <div className="btn-container">
        {index > 0 && (
          <button
            className="btn btn-prev"
            onClick={() => dispatch({ type: "prev" })}
          >
            Prev
          </button>
        )}

        {index < noOfQuestions - 1 ? (
          <button
            className="btn btn-next"
            onClick={() => dispatch({ type: "next" })}
          >
            Next
          </button>
        ) : (
          <button
            className="btn btn-next btn-submit"
            onClick={() => dispatch({ type: "submit" })}
          >
            {review ? "Result" : "Submit"}
          </button>
        )}
      </div>
    </>
  );
};

export default Question;
