import RoomCard from "../components/rooms/RoomCard";
import RoomForm from "../components/rooms/RoomForm";
import RoomTable from "../components/rooms/RoomTable";
import RoomStatus from "../components/rooms/RoomStatus";
import SearchBar from "../components/common/SearchBar";
function Rooms() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">

<SearchBar
  placeholder="Search Rooms..."
/>
      {/* TOP CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <RoomCard title="Total Rooms" value="50" />
        <RoomCard title="Available Rooms" value="20" />
        <RoomCard title="Occupied Rooms" value="30" />
      </div>

      {/* ROOM FORM */}
      <div className="mb-6">
        <RoomForm />
      </div>

      {/* ROOM TABLE */}
      <div className="mb-6">
        <RoomTable />
      </div>

      {/* STATUS SECTION */}
      <RoomStatus />

    </div>
  );
}

export default Rooms;