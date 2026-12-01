import "./ScoreForm.scss";

function ScoreForm({ icon, label = "reaction", score }) {
  return (
    <div className={`scoreForm scoreForm--${label.toLocaleLowerCase()}`}>
      <div htmlFor="" className="scoreForm__label">
        <img src={icon} alt={label} className="scoreForm__icon" />
        <p className="scoreForm__title">{label}</p>
      </div>
      <p className="scoreForm__score">
        <span className="scoreForm__score">{score}</span>{" "}
        <span className="scoreForm__score--tpt">/ 100</span>
      </p>
    </div>
  );
}

export default ScoreForm;
