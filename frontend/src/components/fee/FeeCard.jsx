function FeeCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-700">
        Monthly Hostel Fee
      </h3>

      <h1 className="text-4xl font-bold text-emerald-600 mt-3">
        Rs. 10,000
      </h1>

      <p className="text-slate-500 mt-2">
        Due Date: 10th of Every Month
      </p>
    </div>
  );
}

export default FeeCard;