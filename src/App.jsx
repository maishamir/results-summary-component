import Button from "./components/Button/Button";
import ScoreCard from "./components/ScoreCard/ScoreCard";
import ScoreForm from "./components/ScoreForm/ScoreForm";
import reaction from "./assets/images/icon-reaction.svg";
import "./App.scss";
import Summary from "./components/Summary/Summary";

function App() {
  return (
    <main className="app">
      <div className="app__container">
        <div className="app__scoreCard">
          <ScoreCard />
        </div>
        <div className="app__summary">
          <Summary />
        </div>
      </div>
    </main>
  );
}

export default App;
