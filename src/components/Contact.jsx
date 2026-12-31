import { useEffect, useRef, useState } from "react";
import { useForm } from "@formspree/react";
import { contact, friends, links, status, titles } from "../content";
import { useTimeInIndia } from "../hooks/useTimeInIndia";
import BackToTop from "./BackToTop";
import OutsideLinks from "./OutsideLinks";
import SectionTitle from "./SectionTitle";
import "./Contact.css";

const FORM_ID = "mnpnrljj";
const contactLinks = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Email", href: links.email },
  { label: "Resumes", href: links.resume },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns the problems by field name, or an empty object if all is well.
function findProblems(data) {
  const problems = {};

  for (const { name, missing, invalid } of contact.fields) {
    const value = data.get(name).trim();

    if (!value) problems[name] = missing;
    else if (name === "email" && !EMAIL_PATTERN.test(value)) {
      problems[name] = invalid;
    }
  }

  return problems;
}

function Field({ field, problem, onChange }) {
  const { name, label, placeholder, type, rows } = field;
  const Input = rows ? "textarea" : "input";
  const problemId = `${name}-problem`;

  return (
    <div className="contact-field">
      <label htmlFor={name}>{label}</label>

      <Input
        id={name}
        name={name}
        type={type}
        rows={rows}
        placeholder={placeholder}
        autoComplete={rows ? undefined : name}
        onChange={onChange}
        aria-invalid={Boolean(problem)}
        aria-describedby={problem ? problemId : undefined}
      />

      {problem && (
        <p className="hand contact-problem" id={problemId}>
          {problem}
        </p>
      )}
    </div>
  );
}

function ContactForm() {
  const formRef = useRef(null);
  const [problems, setProblems] = useState({});
  const [state, send, reset] = useForm(FORM_ID);

  // Empty the form once the message is sent.
  useEffect(() => {
    if (state.succeeded) formRef.current.reset();
  }, [state.succeeded]);

  // Then let the button go from "Sent!" back to "Send".
  useEffect(() => {
    if (!state.succeeded) return;

    const timer = setTimeout(reset, 8000);
    return () => clearTimeout(timer);
  }, [state.succeeded, reset]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const found = findProblems(data);
    setProblems(found);

    const [firstProblem] = Object.keys(found);
    if (firstProblem) form.elements[firstProblem].focus();
    else send(data);
  };

  const clearProblem = (name) => {
    if (problems[name]) setProblems({ ...problems, [name]: undefined });
  };

  // What Formspree itself says about a field, for example a rejected address.
  const problemFromServer = (name) =>
    state.errors?.getFieldErrors(name)[0]?.message;

  let buttonText = contact.send;
  if (state.submitting) buttonText = contact.sending;
  if (state.succeeded) buttonText = contact.sent;

  return (
    <form
      className="contact-form"
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="contact-fields">
        {contact.fields.map((field) => (
          <Field
            key={field.name}
            field={field}
            problem={problems[field.name] ?? problemFromServer(field.name)}
            onChange={() => clearProblem(field.name)}
          />
        ))}
      </div>

      <div className="contact-send">
        <button
          className="button button-filled"
          type="submit"
          disabled={state.submitting}
        >
          {buttonText}
        </button>

        <p className="contact-result" role="status">
          {state.succeeded && contact.thanks}
          {state.errors && contact.failed}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const time = useTimeInIndia();

  return (
    <section className="section wrap contact" id="contact">
      <div className="contact-about">
        <SectionTitle title={titles.contact} />
        <p className="contact-text">{contact.text}</p>
        <p className="contact-time">
          It's {time} here <span className="hand contact-status">{status}</span>
        </p>
        <p className="contact-friends">
          {friends.before}{" "}
          <a href={friends.link} target="_blank" rel="noreferrer">
            {friends.linkText}
          </a>{" "}
          {friends.after}
        </p>
      </div>

      <nav className="contact-links" aria-label="Other ways to reach me">
        <OutsideLinks items={contactLinks} />
      </nav>

      <ContactForm />
      <BackToTop />
    </section>
  );
}
