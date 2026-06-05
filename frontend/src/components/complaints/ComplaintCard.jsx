function ComplaintCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h3 className="text-slate-500">{title}</h3>
      <h1 className="text-4xl font-bold text-violet-600 mt-2">
        {value}
      </h1>
    </div>
  );
}

export default ComplaintCard;