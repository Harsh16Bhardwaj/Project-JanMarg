import Sidebar from "@/app/components/sidebar/Sidebar";
import { AdminProtectedRoute } from "@/app/components/protectedRoute/protectedRoute";

export default function WebLayout({ children }) {
  return (
    <AdminProtectedRoute>
      <div className="">
        <Sidebar />
        <main className="ml-64 p-6">{children}</main>
      </div>
    </AdminProtectedRoute>
  );
}
