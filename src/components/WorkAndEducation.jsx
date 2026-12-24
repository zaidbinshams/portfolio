import { education, titles, work } from "../content";
import EntryList from "./EntryList";
import SectionTitle from "./SectionTitle";
import "./WorkAndEducation.css";

export default function WorkAndEducation() {
  return (
    <div className="work-and-education wrap">
      <section className="section" id="experience">
        <SectionTitle title={titles.work} />
        <EntryList entries={work} />
      </section>

      <section className="section" id="education">
        <SectionTitle title={titles.education} />
        <EntryList entries={education} />
      </section>
    </div>
  );
}
