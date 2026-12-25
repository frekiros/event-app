import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/home";
import EventDetails from "./pages/EventDetails";
import CreateEvent from "./pages/CreateEvent";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  const [newEvents, setNewEvents] = useState([]);

  function addEvent(event) {
    setNewEvents((previousEvents) => [event, ...previousEvents]);
  }

  return (
    <>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home newEvents={newEvents} />} />

          <Route
            path="/events/:id"
            element={<EventDetails newEvents={newEvents} />}
          />

          <Route path="/create" element={<CreateEvent addEvent={addEvent} />} />

          <Route path="/about" element={<About />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <p>© 2026 EventHub. Discover. Connect. Experience.</p>
      </footer>
    </>
  );
}

export default App;
