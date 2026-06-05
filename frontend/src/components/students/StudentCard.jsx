function StudentCard({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
      <h3 className="text-slate-500 font-medium">
        {title}
      </h3>

      <h1 className="text-4xl font-bold text-emerald-600 mt-2">
        {value}
      </h1>
    </div>
  );
}

export default StudentCard;