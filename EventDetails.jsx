import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function EventDetails({ newEvents }) {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvent() {
      setLoading(true);
      setError("");
      setEvent(null);

      const createdEvent = newEvents.find((item) => String(item.id) === id);

      if (createdEvent) {
        setEvent(createdEvent);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
        );

        if (!response.ok) {
          throw new Error("Event not found");
        }

        const data = await response.json();

        if (!data.id) {
          throw new Error("Event not found");
        }

        setEvent({
          id: data.id,
          title: data.title,
          description: data.body,
          date: `2027-01-${String((data.id % 28) + 1).padStart(2, "0")}`,
          location: ["Adama", "Addis Ababa", "Hawassa"][data.id % 3],
          category: ["Technology", "Education", "Community"][data.id % 3],
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id, newEvents]);

  if (loading) return <p className="status">Loading event...</p>;

  if (error) return <p className="error">{error}</p>;

  if (!event) return <p className="status">Event not found.</p>;

  return (
    <div className="details-page">
      <div className="details-icon">🎉</div>

      <span className="category">{event.category}</span>

      <h1>{event.title}</h1>

      <div className="details-info">
        <p>📅 Date: {event.date}</p>
        <p>📍 Location: {event.location}</p>
        <p>🏷️ Category: {event.category}</p>
      </div>

      <h3>About This Event</h3>

      <p>{event.description}</p>

      <Link to="/" className="details-btn">
        ← Back to Events
      </Link>
    </div>
  );
}

export default EventDetails;
