function ComplaintTable() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">

      <table className="w-full">

        <thead className="bg-violet-600 text-white">
          <tr>
            <th className="p-4">Student</th>
            <th className="p-4">Title</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>

        <tbody>

          <tr className="border-b">
            <td className="p-4">Ali Khan</td>
            <td className="p-4">Fan Issue</td>
            <td className="p-4">
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                Pending
              </span>
            </td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default ComplaintTable;