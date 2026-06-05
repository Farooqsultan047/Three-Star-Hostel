function StudentTable() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">

      <table className="w-full">

        <thead className="bg-emerald-600 text-white">

          <tr>
            <th className="p-4 text-left">ID</th>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Room</th>
            <th className="p-4 text-left">Status</th>
          </tr>

        </thead>

        <tbody>

          <tr className="border-b">
            <td className="p-4">1</td>
            <td className="p-4">Ali Khan</td>
            <td className="p-4">03001234567</td>
            <td className="p-4">101</td>
            <td className="p-4">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                Active
              </span>
            </td>
          </tr>

          <tr>
            <td className="p-4">2</td>
            <td className="p-4">Ahmed Raza</td>
            <td className="p-4">03111234567</td>
            <td className="p-4">102</td>
            <td className="p-4">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                Active
              </span>
            </td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;