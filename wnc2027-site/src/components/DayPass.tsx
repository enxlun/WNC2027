import { EVENT, formatPrice } from "../data/event";
import { Roll } from "./Roll";
import "../styles/daypass.css";

/** The second, smaller ticket: one day instead of the whole conference, with its own Google Form. */
export function DayPass() {
  const { label, price, days, formUrl } = EVENT.dayPass;
  return (
    <div className="daypass">
      <div className="daypass-main">
        <p className="daypass-label">{label}</p>
        {price === null ? <p className="daypass-tba">Price to be announced</p> : <p className="daypass-price">{formatPrice(price)}</p>}
        <p className="daypass-note">{days ? `Valid for one day: ${days}` : "Can't stay for the whole conference? Join us for a day."}</p>
      </div>
      <a className="btn btn-outline-light daypass-btn" href={formUrl} target="_blank" rel="noreferrer" data-cursor-magnetic>
        <Roll>Get a day pass</Roll>
      </a>
    </div>
  );
}
