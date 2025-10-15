import React, { useState, useEffect } from "react";
import PersonForm from "./components/PersonForm";
import PersonList from "./components/PersonList";

const App = () => {
  const [people, setPeople] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch people from API
  const fetchPeople = async () => {
    const res = await fetch("http://localhost:5000/api/people");
    const data = await res.json();
    setPeople(data);
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  // Add or Update person
  const handleSave = async (person) => {
    const method = person._id ? "PUT" : "POST";
    const url = person._id
      ? `http://localhost:5000/api/people/${person._id}`
      : "http://localhost:5000/api/people";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(person),
    });

    setShowForm(false);
    setSelectedPerson(null);
    fetchPeople();
  };

  // Delete person
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/people/${id}`, { method: "DELETE" });
    fetchPeople();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6 text-[#064354]">People Manager</h1>

      <button
        onClick={() => {
          setSelectedPerson(null);
          setShowForm(true);
        }}
        className="bg-[#064354] text-white px-4 py-2 rounded-md hover:bg-[#04343d]"
      >
        ➕ Add Person
      </button>

      <PersonList
        people={people}
        onEdit={(person) => {
          setSelectedPerson(person);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />

      {showForm && (
        <PersonForm
          person={selectedPerson}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default App;
