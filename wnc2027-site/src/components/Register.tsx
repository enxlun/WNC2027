import { EVENT } from "../data/event";
import { Reveal } from "./Reveal";
import { Roll } from "./Roll";

const SOON = EVENT.comingSoon.registration;

const STEPS = [
  SOON
    ? { n: "1", title: "Get notified", body: `Follow @${EVENT.instagram}. We will post the moment registration opens.` }
    : { n: "1", title: "Register", body: "Fill in the registration form with your details and any dietary needs." },
  { n: "2", title: "Confirm", body: "Pay the delegate fee once it is announced and keep your confirmation." },
  { n: "3", title: "Get ready", body: "Pack for winter, star your sessions and meet us in Mongolia." },
];

export function Register() {
  return (
    <section id="register" className="section section--ink">
      <div className="container">
        <Reveal className="register">
          <div className="register-main">
            <p className="eyebrow">Register{SOON ? " · Coming soon" : ""}</p>
            <h2 className="display">
              See you in
              <br />
              {EVENT.place}.
            </h2>
            <p className="lead">
              {EVENT.dateLabel} · {EVENT.org}
            </p>
            <div className="hero-cta">
              {SOON ? (
                <span className="btn btn-light btn-lg is-disabled" aria-disabled="true">
                  <span className="soon-dot" aria-hidden="true" />
                  Registration opens soon
                </span>
              ) : (
                <a className="btn btn-light btn-lg" href={EVENT.registerUrl}>
                  <Roll>Register for WNC 2027</Roll>
                </a>
              )}
              <a className="btn btn-outline-light btn-lg" href={EVENT.instagramUrl} target="_blank" rel="noreferrer" data-cursor-magnetic>
                <Roll>{SOON ? `Get notified on @${EVENT.instagram}` : `Follow @${EVENT.instagram}`}</Roll>
              </a>
            </div>
            <dl className="register-facts">
              <div>
                <dt>{SOON ? "Opens" : "Deadline"}</dt>
                <dd>{SOON ? "Coming soon" : EVENT.registrationDeadline}</dd>
              </div>
              <div>
                <dt>Delegate fee</dt>
                <dd>To be announced</dd>
              </div>
              <div>
                <dt>Questions</dt>
                <dd>DM @{EVENT.instagram}</dd>
              </div>
            </dl>
          </div>

          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="step-n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
