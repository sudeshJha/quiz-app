import React from "react";

const ResultScreen = ({
  dispatch,
  questions,
  answers,
  maxPoints,
  points,
  highScore,
  timeTaken,
}) => {
  const checkDifficulty = (ques, i) => {
    switch (ques.difficulty) {
      case "easy":
        easyCorrect =
          ques.answer === answers[i] ? easyCorrect + 1 : easyCorrect;
        easyTotal++;
        break;
      case "medium":
        mediumCorrect =
          ques.answer === answers[i] ? mediumCorrect + 1 : mediumCorrect;
        mediumTotal++;
        break;
      case "hard":
        hardCorrect =
          ques.answer === answers[i] ? hardCorrect + 1 : hardCorrect;
        hardTotal++;
        break;
      default:
        throw new Error("Unkown Action");
    }
  };

  const noOfQuestions = questions.length;
  const attempted = answers.reduce(
    (num, ans) => (ans !== null ? num + 1 : num),
    0,
  );

  const minutes = Math.floor(Math.abs(timeTaken / 60));
  const seconds = Math.abs(timeTaken % 60);

  let totalCorrect = 0;
  let easyCorrect = 0;
  let mediumCorrect = 0;
  let hardCorrect = 0;
  let easyTotal = 0;
  let mediumTotal = 0;
  let hardTotal = 0;

  questions.forEach((ques, i) => {
    if (ques.answer === answers[i]) {
      totalCorrect++;
    }
    checkDifficulty(ques, i);
  });

  return (
    <div className="result">
      <h1>QUIZ RESULT</h1>
      <p className="result-attempted">
        Questions Attempted :{" "}
        <strong>
          {attempted}/{noOfQuestions}
        </strong>
      </p>

      <p className="result-attempted">
        Correct Questions :{" "}
        <strong>
          {totalCorrect}/{noOfQuestions}
        </strong>
      </p>

      <p className="result-easy">
        Easy :{" "}
        <strong>
          {easyCorrect}/{easyTotal}
        </strong>
      </p>
      <p className="result-medium">
        Medium :{" "}
        <strong>
          {mediumCorrect}/{mediumTotal}
        </strong>
      </p>
      <p className="result-hard">
        Hard :{" "}
        <strong>
          {hardCorrect}/{hardTotal}
        </strong>
      </p>

      <p className="result-points">
        Points :{" "}
        <strong>
          {points}/{maxPoints}
        </strong>
      </p>
      <p className="result-points">
        Highscore : <strong>{highScore}</strong>
      </p>

      <p className="result-time">
        Time taken :{" "}
        <strong>
          {minutes > 0 && `${minutes} mins`} {seconds} secs
        </strong>
      </p>

      <div>
        <button className="btn" onClick={() => dispatch({ type: "review" })}>
          Review Quiz
        </button>
        <button
          className="btn btn-submit"
          onClick={() => dispatch({ type: "restart" })}
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;
