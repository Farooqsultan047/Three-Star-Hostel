function FeeTable() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">
      <table className="w-full">

        <thead className="bg-emerald-600 text-white">
          <tr>
            <th className="p-4 text-left">Student</th>
            <th className="p-4 text-left">Month</th>
            <th className="p-4 text-left">Amount</th>
            <th className="p-4 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-b">
            <td className="p-4">Ali Khan</td>
            <td className="p-4">June</td>
            <td className="p-4">Rs. 10,000</td>
            <td className="p-4">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                Paid
              </span>
            </td>
          </tr>

          <tr>
            <td className="p-4">Ahmed Raza</td>
            <td className="p-4">June</td>
            <td className="p-4">Rs. 10,000</td>
            <td className="p-4">
              <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">
                Pending
              </span>
            </td>
          </tr>
        </tbody>

      </table>
    </div>
  );
}

export default FeeTable;