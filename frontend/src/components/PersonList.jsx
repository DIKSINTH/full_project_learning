import React from "react";

const PersonList = ({ people, onEdit, onDelete }) => {
  return (
    <div className="mt-6 w-full max-w-md bg-white shadow-md rounded-md p-4">
      {people.length === 0 ? (
        <p className="text-gray-500 text-center">No people added yet.</p>
      ) : (
        people.map((p) => (
          <div
            key={p._id}
            className="flex justify-between items-center border-b py-2"
          >
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-gray-500">{p.email}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => onEdit(p)}
                className="text-blue-500 hover:underline"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(p._id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default PersonList;
