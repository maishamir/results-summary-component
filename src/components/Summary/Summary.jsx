import ScoreForm from "../ScoreForm/ScoreForm";
import "./Summary.scss";
import { scores } from "../../scores";
import Button from "../Button/Button";

function Summary() {
  return (
    <section className="summary">
      <h2 className="summary__title">Summary</h2>
      <div className="summary__scores">
        {scores.map((score) => {
          return (
            <ScoreForm
              key={score.id}
              icon={score.icon}
              label={score.category}
              score={score.score}
            />
          );
        })}
      </div>
      <Button />
    </section>
  );
}

export default Summary;
