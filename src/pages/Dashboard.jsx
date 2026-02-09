import KPICards from "../components/common/dashboard/KPICards";
import Charts from "./../components/common/dashboard/Charts";

export default function Dashboard() {
  const userRole = localStorage.getItem("role"); // admin / user

  return (
    <>
      <KPICards />
      <Charts />

      {userRole === "admin" && <Charts />}

      {userRole === "user" && (
        <h3>Welcome User! Limited Access</h3>
      )}
    </>
  );
}
