import React, { useEffect } from "react";

const Timer = ({ secondsRemaining, dispatch, review }) => {
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;

  useEffect(() => {
    if (review) return;

    const id = setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);

    return () => clearInterval(id);
  });

  return (
    <div className="timer">
      {review
        ? "00 : 00"
        : `${minutes < 10 ? "0" + minutes : minutes} : ${seconds < 10 ? " 0" + seconds : seconds}`}
    </div>
  );
};

export default Timer;
