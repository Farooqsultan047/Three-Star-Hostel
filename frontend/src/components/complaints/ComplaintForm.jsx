function ComplaintForm() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        Submit Complaint
      </h2>

      <form className="space-y-4">

        <input
          type="text"
          placeholder="Student Name"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Complaint Title"
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          rows="4"
          placeholder="Complaint Description"
          className="w-full border p-3 rounded-lg"
        />

        <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg">
          Submit Complaint
        </button>

      </form>

    </div>
  );
}

export default ComplaintForm;