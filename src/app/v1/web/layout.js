import Sidebar from "../../components/sidebar/Sidebar";
import { CitizenProtectedRoute } from "../../components/protectedRoute/protectedRoute";

export default function WebLayout({ children }) {
  return (
    <CitizenProtectedRoute>
      <div className="">
        <Sidebar />
        <main className="ml-64 p-6">{children}</main>
      </div>
    </CitizenProtectedRoute>
  );
}
