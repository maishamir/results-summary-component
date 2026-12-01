import { scores } from "../../scores";
import "./ScoreCard.scss";

function calcAvg() {
  let sum = 0;
  scores.forEach((score) => {
    sum += score.score;
  });

  return Math.floor(sum / scores.length);
}

function ScoreCard() {
  const avg = calcAvg();

  return (
    <article className="scoreCard">
      <h2 className="scoreCard__label">Your Result:</h2>
      <div className="scoreCard__score">
        <h1 className="scoreCard__result">{avg}</h1>
        <small className="scoreCard__subtitle">of 100</small>
      </div>

      <div className="scoreCard__body">
        <h2 className="scoreCard__title">Great</h2>
        <p className="scoreCard__text">
          You scored higher than 65% of the people who have taken these tests.
        </p>
      </div>
    </article>
  );
}

export default ScoreCard;
