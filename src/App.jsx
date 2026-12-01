import Button from "./components/Button/Button";
import ScoreCard from "./components/ScoreCard/ScoreCard";
import ScoreForm from "./components/ScoreForm/ScoreForm";
import reaction from "./assets/images/icon-reaction.svg";
import { scores } from "./scores";

function App() {
  return (
    <>
      <ScoreCard />
      {scores.map(score => {
        return <ScoreForm key={score.id} icon={score.icon} label={score.category} score={score.score}/>
      })}
      <ScoreForm icon={reaction} />
      <Button />
    </>
  );
}

export default App;
