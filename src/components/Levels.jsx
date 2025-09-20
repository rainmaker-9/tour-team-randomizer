export default function Levels({ levels = [], levelIndex = 0 }) {
  return (
    levels.length > 0 && (
      <ul className="shadow">
        <h3 className="font-bold">Level {levelIndex + 2}</h3>
        {levels.map((player, i) => {
          return <li key={i}>{player}</li>;
        })}
      </ul>
    )
  );
}
