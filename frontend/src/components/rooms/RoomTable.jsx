function RoomTable() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">

      <table className="w-full">

        <thead className="bg-orange-600 text-white">
          <tr>
            <th className="p-4">Room No</th>
            <th className="p-4">Capacity</th>
            <th className="p-4">Rent</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>

        <tbody>

          <tr className="border-b">
            <td className="p-4">101</td>
            <td className="p-4">2</td>
            <td className="p-4">10000</td>
            <td className="p-4">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                Available
              </span>
            </td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default RoomTable;