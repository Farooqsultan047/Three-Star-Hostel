import StudentCard from "../components/students/StudentCard";
import StudentForm from "../components/students/StudentFrom";
import StudentTable from "../components/students/StudentTable";
import StudentProfile from "../components/students/StudentProfile";
import SearchBar from "../components/common/SearchBar";
function Students() {
  return (
    <div className="bg-slate-50 min-h-screen p-6">
  <SearchBar
  placeholder="Search Students..."
/>
      <div className="grid md:grid-cols-3 gap-6 mb-6">

        <StudentCard
          title="Total Students"
          value="120"
        />
        <StudentCard
          title="Male Students"
          value="80"
        />

        <StudentCard
          title="Female Students"
          value="40"
        />

      </div>

      <div className="mb-6">
        <StudentForm />
      </div>

      <div className="mb-6">
        <StudentTable />
      </div>

      <StudentProfile />

    </div>
  );
}

export default Students;