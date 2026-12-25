import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent({ addEvent }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    category: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Event title is required";
    }

    if (!formData.date) {
      newErrors.date = "Please select a date";
    } else if (formData.date < new Date().toISOString().split("T")[0]) {
      newErrors.date = "Date cannot be in the past";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const event = {
      ...formData,
      id: `local-${Date.now()}`,
    };

    addEvent(event);

    navigate("/");
  }

  return (
    <section className="form-section">
      <h1>Create a New Event</h1>

      <p>Fill in the information below to publish your event.</p>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Event Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Enter event title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}

        <label htmlFor="date">Event Date</label>
        <input
          id="date"
          name="date"
          type="date"
          min={new Date().toISOString().split("T")[0]}
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <p className="field-error">{errors.date}</p>}

        <label htmlFor="location">Location</label>
        <input
          id="location"
          name="location"
          type="text"
          placeholder="Enter event location"
          value={formData.location}
          onChange={handleChange}
        />
        {errors.location && <p className="field-error">{errors.location}</p>}

        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">Select category</option>
          <option value="Technology">Technology</option>
          <option value="Education">Education</option>
          <option value="Business">Business</option>
          <option value="Music">Music</option>
          <option value="Community">Community</option>
          <option value="Sports">Sports</option>
        </select>
        {errors.category && <p className="field-error">{errors.category}</p>}

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          placeholder="Describe your event..."
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && (
          <p className="field-error">{errors.description}</p>
        )}

        <button type="submit" className="submit-btn">
          Publish Event
        </button>
      </form>
    </section>
  );
}

export default CreateEvent;
