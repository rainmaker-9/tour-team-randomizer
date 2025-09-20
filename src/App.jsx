import { useState } from "react";
import "./App.css";
import Captains from "./components/Captains";
import Levels from "./components/Levels";
import RandomTeams from "./components/RandomTeams";

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [captainsOrg, setCaptainsOrg] = useState([]);
  const [level1Org, setLevel1Org] = useState([]);
  const [level2Org, setLevel2Org] = useState([]);
  const [level3Org, setLevel3Org] = useState([]);
  const [level4Org, setLevel4Org] = useState([]);
  const [randomTeams, setRandomTeams] = useState([]);

  const levels = [level1Org, level2Org, level3Org, level4Org];

  const fetchPlayers = () => {
    setRandomTeams([]);
    setIsProcessing(true);
    fetch("/playerlist.json")
      .then(
        (response) => {
          response.json().then((data) => {
            setCaptainsOrg(data.Captains);
            setLevel1Org(data.Levels[0]);
            setLevel2Org(data.Levels[1]);
            setLevel3Org(data.Levels[2]);
            setLevel4Org(data.Levels[3]);
          });
        },
        (failed) => {}
      )
      .finally(() => setIsProcessing(false));
  };

  const randomizeTeams = () => {
    setRandomTeams([]);
    if (captainsOrg.length > 1) {
      let i = captainsOrg.length;
      while (i >= 1) {
        let team = [];
        team.push(captainsOrg.splice(getRandomInt(captainsOrg.length), 1)[0]);
        team.push(level1Org.splice(getRandomInt(level1Org.length), 1)[0]);
        team.push(level2Org.splice(getRandomInt(level2Org.length), 1)[0]);
        team.push(level3Org.splice(getRandomInt(level3Org.length), 1)[0]);
        team.push(level4Org.splice(getRandomInt(level4Org.length), 1)[0]);
        setRandomTeams((oldItems) => [...oldItems, team]);
        i--;
      }
    } else {
      if (level1Org.length > 0) {
        let team = [];
        team.push(captainsOrg[0]);
        team.push(level1Org[0]);
        team.push(level2Org[0]);
        team.push(level3Org[0]);
        team.push(level4Org[0]);
        setRandomTeams((oldItems) => [...oldItems, team]);
      }
    }
  };

  const getRandomInt = (offset) => {
    return Math.floor(Math.random() * offset);
  };

  return (
    <>
      <h1 className="text-center">Team Randomizer by RC</h1>
      <div className="text-center">
        <button onClick={fetchPlayers}>Get Players</button>
      </div>
      {captainsOrg.length === 0 && isProcessing && (
        <h1 className="text-center">
          <span>Getting players...</span>
        </h1>
      )}
      {captainsOrg.length > 0 && (
        <>
          <Captains captains={captainsOrg} />
          {levels.map((level, i) => {
            return <Levels levels={level} levelIndex={i} key={i} />;
          })}
          <div className="text-center">
            <button onClick={randomizeTeams}>Randomize Teams by Levels</button>
          </div>
        </>
      )}
      {randomTeams.length > 0 && <RandomTeams teams={randomTeams} />}
    </>
  );
}

export default App;
