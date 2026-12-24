import "./EntryList.css";

// Rows with a title and date on top, and a detail with an optional score below.
export default function EntryList({ entries }) {
  return (
    <ul className="entry-list">
      {entries.map(({ title, note, date, detail, score }) => (
        <li key={`${title} ${date}`}>
          <div className="entry-title">
            <h3>{title}</h3>
            {note && <span className="hand">{note}</span>}
          </div>
          <span className="entry-date">{date}</span>

          <span className="entry-detail">{detail}</span>
          {score && <span className="hand entry-score">{score}</span>}
        </li>
      ))}
    </ul>
  );
}
