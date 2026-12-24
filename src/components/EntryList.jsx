import "./EntryList.css";

// Rows with a title and date on top, and the detail with an optional score below.
export default function EntryList({ entries }) {
  return (
    <ul className="entry-list">
      {entries.map(({ title, note, date, detail, link, achievement, score }) => (
        <li key={`${title} ${date}`}>
          <div className="entry-title">
            <h3>{title}</h3>
            {note && <span className="hand">{note}</span>}
          </div>
          <span className="entry-date">{date}</span>

          <div className="entry-bottom">
            <div>
              {link ? (
                <a href={link} target="_blank" rel="noreferrer">
                  {detail}
                </a>
              ) : (
                detail
              )}
              {achievement && <div>{achievement}</div>}
            </div>
            {score && <span className="hand entry-score">{score}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
