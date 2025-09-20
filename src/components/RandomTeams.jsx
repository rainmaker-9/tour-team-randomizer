export default function RandomTeams({ teams = [] }) {
  return teams.map((ele, k) => {
    return (
      <ul key={k}>
        <h3 className="font-bold">Team {ele[0]}</h3>
        {ele.map((player, i) => {
          return <li key={i}>{player}</li>;
        })}
      </ul>
    );
  });
}
