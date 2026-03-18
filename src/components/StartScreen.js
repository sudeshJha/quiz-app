import React from "react";

const StartScreen = ({ noOfQuestions, dispatch }) => {
  return (
    <div className="start-screen">
      <h2>Welcome, to the Java Quiz!</h2>
      <p>{noOfQuestions} question to check how well Anoop Ingole taught you</p>
      <button
        className="btn"
        onClick={() => {
          dispatch({ type: "start" });
        }}
      >
        Start Quiz
      </button>
    </div>
  );
};

export default StartScreen;
