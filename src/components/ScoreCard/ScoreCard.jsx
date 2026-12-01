import { scores } from "../../scores";

function calcAvg() {
  let sum = 0;
  scores.forEach((score) => {
    sum += score.score;
  });

  return Math.floor(sum / scores.length);
}

function ScoreCard() {
  console.log(calcAvg());
  console.log(scores.length);

  return (
    <article className="scoreCard">
      <h2 className="scoreCard__label">Your Result: {calcAvg()}</h2>
      <small className="scoreCard__subtitle">of 100</small>

      <div className="scoreCard__body">
        <h2 className="scoreCard__title">Great</h2>
        <p className="scoreCard__text">You scored higher than 65% of the people who have taken these tests.</p>
      </div>
    </article>
  );
}

export default ScoreCard;
