import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <div className="event-icon">📅</div>

      <div className="event-info">
        <span className="category">{event.category}</span>

        <h3>{event.title}</h3>

        <p>📍 {event.location}</p>
        <p>📆 {event.date}</p>

        <Link to={`/events/${event.id}`} className="details-btn">
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
