import { useState } from "react";

function FeeForm() {
  const [form, setForm] = useState({
    studentName: "",
    amount: "",
    month: "",
    status: "",
  });

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Add Fee Record
      </h2>

      <form className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="Student Name"
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Fee Amount"
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Month"
          className="border p-3 rounded-lg"
        />

        <select className="border p-3 rounded-lg">
          <option>Status</option>
          <option>Paid</option>
          <option>Pending</option>
        </select>

        <button
          className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg md:col-span-2"
        >
          Save Fee
        </button>

      </form>
    </div>
  );
}

export default FeeForm;