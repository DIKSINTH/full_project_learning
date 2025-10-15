import React, { useState, useEffect } from "react";

const PersonForm = ({ person, onSave, onClose }) => {
  const [formData, setFormData] = useState({ name: "", age: "", email: "" });

  useEffect(() => {
    if (person) setFormData(person);
  }, [person]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-md shadow-lg w-80">
        <h2 className="text-xl font-semibold mb-4 text-[#064354]">
          {person ? "Edit Person" : "Add Person"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="w-full border rounded px-3 py-2"
          />
          <input
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Age"
            type="number"
            className="w-full border rounded px-3 py-2"
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            type="email"
            className="w-full border rounded px-3 py-2"
          />

          <div className="flex justify-end space-x-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#064354] text-white rounded hover:bg-[#04343d]"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PersonForm;
