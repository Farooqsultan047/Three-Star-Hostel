function RoomStatus() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold mb-4">
        Room Status
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Total Rooms</span>
          <span className="font-bold text-orange-600">
            50
          </span>
        </div>

        <div className="flex justify-between">
          <span>Available</span>
          <span className="font-bold text-green-600">
            20
          </span>
        </div>

        <div className="flex justify-between">
          <span>Occupied</span>
          <span className="font-bold text-red-600">
            30
          </span>
        </div>

      </div>

    </div>
  );
}

export default RoomStatus;