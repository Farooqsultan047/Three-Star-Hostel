function StudentProfile() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-slate-800 mb-5">
        Latest Student
      </h2>

      <div className="space-y-2">

        <p>
          <span className="font-semibold">Name:</span>
          {" "}Ali Khan
        </p>

        <p>
          <span className="font-semibold">Room:</span>
          {" "}101
        </p>

        <p>
          <span className="font-semibold">Phone:</span>
          {" "}03001234567
        </p>

        <p>
          <span className="font-semibold">Status:</span>
          {" "}Active
        </p>

      </div>

    </div>
  );
}

export default StudentProfile;