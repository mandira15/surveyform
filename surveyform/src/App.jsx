import React, { useState } from "react";


const App = () => {
  return (
    <SurveyForm />
  );
};
export const SurveyForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    transport: "",
    diet: "",
    energy: "",
    ecoActions: [],
    feedback: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const ecoOptions = [
    "Use public transport",
    "Reduce food waste",
    "Switch to LED bulbs",
    "Plant trees",
    "Compost organic waste",
    "Use reusable bags & bottles",
  ];

  // Handle text and dropdown changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle checkbox selections
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      ecoActions: checked
        ? [...prevData.ecoActions, value]
        : prevData.ecoActions.filter((action) => action !== value),
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.transport || !formData.diet || !formData.energy) {
      alert("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="survey-container">
      <h2>🌍 Carbon Emission Tracker - Survey</h2>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          {/* Name Input */}
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          {/* Transport Dropdown */}
          <label>Primary Mode of Transport:</label>
          <select name="transport" value={formData.transport} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Car">Car</option>
            <option value="Bicycle">Bicycle</option>
            <option value="Public Transport">Public Transport</option>
            <option value="Walking">Walking</option>
          </select>

          {/* Diet Dropdown */}
          <label>Diet Type:</label>
          <select name="diet" value={formData.diet} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Meat-based">Meat-based</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
          </select>

          {/* Energy Usage Dropdown */}
          <label>How do you use energy at home?</label>
          <select name="energy" value={formData.energy} onChange={handleChange} required>
            <option value="">-- Select --</option>
            <option value="Renewable sources">Renewable sources</option>
            <option value="Energy-efficient appliances">Energy-efficient appliances</option>
            <option value="Regular electricity usage">Regular electricity usage</option>
          </select>

          {/* Eco-Friendly Actions (Checkboxes) */}
          <label>Which eco-friendly actions do you follow?</label>
          <div className="checkbox-group">
            {ecoOptions.map((action, index) => (
              <label key={index}>
                <input
                  type="checkbox"
                  value={action}
                  checked={formData.ecoActions.includes(action)}
                  onChange={handleCheckboxChange}
                />
                {action}
              </label>
            ))}
          </div>

          {/* Feedback Textarea */}
          <label>Any additional thoughts or suggestions?</label>
          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            placeholder="Share your thoughts..."
          />

          {/* Submit Button */}
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div className="summary">
          <h3>🎉 Survey Submitted! Here’s Your Summary:</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Transport:</strong> {formData.transport}</p>
          <p><strong>Diet:</strong> {formData.diet}</p>
          <p><strong>Energy Usage:</strong> {formData.energy}</p>
          <p><strong>Eco-Friendly Habits:</strong> {formData.ecoActions.join(", ") || "None"}</p>
          <p><strong>Feedback:</strong> {formData.feedback || "No feedback given."}</p>
          <button onClick={() => setSubmitted(false)}>Take Survey Again</button>
        </div>
      )}
    </div>
  );
};
export default App;
