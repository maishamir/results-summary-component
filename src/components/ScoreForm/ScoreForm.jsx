import React from "react";

function ScoreForm({ icon, label, score }) {
  return (
    <div className="scoreForm">
      <label htmlFor="" className="scoreForm__label">
        <img src={icon} alt={label} className="scoreForm__icon" />
        <p className="scoreForm__title">{label}</p>
      </label>
      <p className="scoreForm__score">{score} / 100</p>
    </div>
  );
}

export default ScoreForm;
