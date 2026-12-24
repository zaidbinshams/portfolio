import "./SectionTitle.css";

// A section heading, with an optional handwritten part after it.
export default function SectionTitle({ title }) {
  return (
    <h2 className="section-title">
      {title.text}
      {title.note && (
        <>
          {" "}
          <span className="hand section-title-note">{title.note}</span>
        </>
      )}
    </h2>
  );
}
