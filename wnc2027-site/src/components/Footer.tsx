import { EVENT, NAV_LINKS } from "../data/event";
import { KnotFrame } from "./Knot";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <KnotFrame className="knot-footer" />
      <div className="container footer-inner">
        <Wordmark className="footer-logo wordmark--inverse" />
        <div className="footer-cols">
          <div>
            <h4>{EVENT.fullName}</h4>
            <p>
              {EVENT.org}
              <br />
              {EVENT.dateLabel}
              <br />
              {EVENT.place}
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <a className="footer-ig" href={EVENT.instagramUrl} target="_blank" rel="noreferrer">
              @{EVENT.instagram}
            </a>
            <a className="to-top" href="#home">
              Back to top ↑
            </a>
          </div>
        </div>
        <p className="footer-fine">
          © {new Date().getFullYear()} Enkhluun (
          <a href="https://github.com/enxlun" target="_blank" rel="noreferrer">
            @enxlun
          </a>
          ). All rights reserved. WNC 2027 is a conference of {EVENT.org}.
        </p>
      </div>
    </footer>
  );
}
