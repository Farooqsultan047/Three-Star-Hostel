import FeeCard from "../components/fee/FeeCard";
import FeeForm from "../components/fee/FeeForm";
import FeeTable from "../components/fee/FeeTable";
import PaymentHistory from "../components/fee/PaymentHistory";
import SearchBar from "../components/common/SearchBar";

function Fees() {
  
  return (
    <div className="bg-slate-50 min-h-screen p-6">
<SearchBar
  placeholder="Search Fee Records..."
/>
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <FeeCard />
        <FeeCard />
        <FeeCard />
      </div>

      <div className="mb-6">
        <FeeForm />
      </div>

      <div className="mb-6">
        <FeeTable />
      </div>

      <PaymentHistory />

    </div>
  );
}

export default Fees;