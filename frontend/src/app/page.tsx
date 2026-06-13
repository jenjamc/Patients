import ProtectedRoute from "@/shared/components/ProtectedRoute";
import PatientsPage from "@/views/PatientsPage";

export default function HomePage() {
  return (
    <ProtectedRoute>
      <PatientsPage />
    </ProtectedRoute>
  );
}
