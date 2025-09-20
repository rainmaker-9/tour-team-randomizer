export default function Captains({ captains = [] }) {
  return (
    captains.length > 0 && (
      <ul className="shadow">
        <h3 className="font-bold">Captains (Level 1)</h3>
        {captains.map((player, i) => {
          return <li key={i}>{player}</li>;
        })}
      </ul>
    )
  );
}
