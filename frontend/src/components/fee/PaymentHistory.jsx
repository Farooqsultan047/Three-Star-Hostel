function PaymentHistory() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-slate-800 mb-5">
        Payment History
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between items-center border-b pb-3">
          <div>
            <h3 className="font-semibold">Ali Khan</h3>
            <p className="text-slate-500 text-sm">
              June 2026
            </p>
          </div>

          <span className="text-emerald-600 font-bold">
            Rs. 10,000
          </span>
        </div>

        <div className="flex justify-between items-center border-b pb-3">
          <div>
            <h3 className="font-semibold">Ahmed Raza</h3>
            <p className="text-slate-500 text-sm">
              May 2026
            </p>
          </div>

          <span className="text-emerald-600 font-bold">
            Rs. 10,000
          </span>
        </div>

      </div>

    </div>
  );
}

export default PaymentHistory;