import React, { useEffect, useReducer } from "react";
import StartScreen from "./components/StartScreen";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import Error from "./components/Error";
import Question from "./components/Question";
import Progress from "./components/Progress";
import HighScore from "./components/HighScore";
import Panel from "./components/Panel";
import ResultScreen from "./components/ResultScreen";
import Timer from "./components/Timer";

const initialState = {
  questions: null,
  status: "loading",
  index: null,
  answers: null,
  review: false,
  highScore: 0,
  points: 0,
  secondsRemaining: null,
};

const SECONDS_PER_QUESTION = 10;

const reducer = function (state, action) {
  switch (action.type) {
    case "dataRecieved":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
        answers: Array.from({ length: action.payload.length }, () => null),
        secondsRemaining: action.payload.length * SECONDS_PER_QUESTION,
      };
    case "dataFailed":
      return { ...state, status: "error" };
    case "start":
      return { ...state, status: "active", index: 0 };
    case "prev":
      return { ...state, index: state.index - 1 };
    case "next":
      return { ...state, index: state.index + 1 };
    case "newAnswer":
      return {
        ...state,
        answers: state.answers.map((ans, i) =>
          i === state.index ? action.payload : ans,
        ),
        points:
          action.payload === state.questions[state.index].answer
            ? state.points + state.questions[state.index].points
            : state.points,
      };
    case "selectQuestionTile":
      return {
        ...state,
        index: action.payload,
      };
    case "submit":
      return {
        ...state,
        status: "finish",
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      };
    case "review":
      return { ...state, status: "active", review: true };
    case "restart":
      return {
        ...initialState,
        status: "ready",
        points: 0,
        highScore: state.highScore,
        index: null,
        answers: Array.from({ length: state.questions.length }, () => null),
        questions: state.questions,
        review: false,
        secondsRemaining: state.questions.length * SECONDS_PER_QUESTION,
      };
    case "tick":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status:
          state.secondsRemaining <= 0 && !state.review
            ? "finish"
            : state.status,
      };
    default:
      throw new Error("Unkown Action");
  }
};

const App = () => {
  const [
    {
      questions,
      status,
      index,
      highScore,
      answers,
      points,
      review,
      secondsRemaining,
    },
    dispatch,
  ] = useReducer(reducer, initialState);

  // ----------------------------- FETCHING THE DATA
  useEffect(() => {
    fetch("/data/questions.json")
      .then((res) => res.json())
      .then((data) =>
        dispatch({ type: "dataRecieved", payload: data.questions }),
      )
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);

  const noOfQuestions = questions?.length;
  const maxPoints = questions?.reduce(
    (points, ques) => points + ques.points,
    0,
  );
  const attemptedQuestions = answers?.reduce(
    (num, ans) => (ans != null ? num + 1 : num),
    0,
  );

  return (
    <div className="app">
      {status !== "loading"} <HighScore highScore={highScore} />
      <Main>
        {status === "loading" && (
          <>
            <Header />
            <Loader />
          </>
        )}
        {status === "error" && (
          <>
            <Header />
            <Error />
          </>
        )}
        {status === "ready" && (
          <>
            <Header />
            <StartScreen noOfQuestions={noOfQuestions} dispatch={dispatch} />
          </>
        )}
        {status === "active" && (
          <>
            <Panel
              noOfQuestions={noOfQuestions}
              questions={questions}
              answers={answers}
              dispatch={dispatch}
              index={index}
            />

            <Progress
              noOfQuestions={noOfQuestions}
              points={points}
              maxPoints={maxPoints}
              attemptedQuestions={attemptedQuestions}
            />

            <Question
              question={questions.at(index)}
              index={index}
              dispatch={dispatch}
              noOfQuestions={noOfQuestions}
              answers={answers}
              review={review}
            />

            <Timer
              dispatch={dispatch}
              secondsRemaining={secondsRemaining}
              review={review}
            />
          </>
        )}

        {status === "finish" && (
          <ResultScreen
            dispatch={dispatch}
            questions={questions}
            answers={answers}
            maxPoints={maxPoints}
            points={points}
            highScore={highScore}
            timeTaken={noOfQuestions * SECONDS_PER_QUESTION - secondsRemaining}
          />
        )}
      </Main>
    </div>
  );
};

export default App;
