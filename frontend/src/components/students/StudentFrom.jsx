function StudentForm() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Add New Student
      </h2>

      <form className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="Full Name"
          className="border p-3 rounded-lg"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Room Number"
          className="border p-3 rounded-lg"
        />

        <select className="border p-3 rounded-lg">
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="date"
          className="border p-3 rounded-lg"
        />

        <button
          className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg"
        >
          Add Student
        </button>

      </form>

    </div>
  );
}

export default StudentForm;