import ComplaintCard from "../components/complaints/ComplaintCard";
import ComplaintForm from "../components/complaints/ComplaintForm";
import ComplaintTable from "../components/complaints/ComplaintTable";
import ComplaintHistory from "../components/complaints/ComplaintHistory";
import SearchBar from "../components/common/SearchBar";
function Complaint() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
<SearchBar
  placeholder="Search Complaints..."
/>
      {/* TOP CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <ComplaintCard title="Total Complaints" value="25" />
        <ComplaintCard title="Pending" value="10" />
        <ComplaintCard title="Resolved" value="15" />
      </div>

      {/* FORM */}
      <div className="mb-6">
        <ComplaintForm />
      </div>

      {/* TABLE */}
      <div className="mb-6">
        <ComplaintTable />
      </div>

      {/* HISTORY */}
      <ComplaintHistory />

    </div>
  );
}

export default Complaint;