function RoomForm() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        Add Room
      </h2>

      <form className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          placeholder="Room Number"
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Capacity"
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Monthly Rent"
          className="border p-3 rounded-lg"
        />

        <select className="border p-3 rounded-lg">
          <option>Status</option>
          <option>Available</option>
          <option>Occupied</option>
        </select>

        <button className="md:col-span-2 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg">
          Add Room
        </button>

      </form>

    </div>
  );
}

export default RoomForm;