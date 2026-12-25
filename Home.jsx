import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";

function Home({ newEvents }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=12",
        );

        if (!response.ok) {
          throw new Error("Failed to load events");
        }

        const data = await response.json();

        const formattedEvents = data.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.body,
          date: `2027-01-${String((item.id % 28) + 1).padStart(2, "0")}`,
          location: ["Adama", "Addis Ababa", "Hawassa"][item.id % 3],
          category: ["Technology", "Education", "Community"][item.id % 3],
        }));

        setEvents(formattedEvents);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const allEvents = [...newEvents, ...events];

  const filteredEvents = allEvents.filter((event) =>
    `${event.title} ${event.category} ${event.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <section>
      <div className="hero">
        <h1>Discover Amazing Events</h1>

        <p>
          Find exciting events, connect with people, and create unforgettable
          experiences.
        </p>

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <h2 className="section-title">Upcoming Events</h2>

      {loading && <p className="status">Loading events...</p>}

      {error && (
        <p className="error">
          {error}. Please check your internet connection and try again.
        </p>
      )}

      {!loading && !error && filteredEvents.length === 0 && (
        <p className="status">No events found.</p>
      )}

      {!loading && !error && (
        <div className="event-grid">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;
