import PublicOnlyRoute from "@/shared/components/PublicOnlyRoute";
import RegisterPage from "@/views/RegisterPage";

export default function RegisterRoute() {
  return (
    <PublicOnlyRoute>
      <RegisterPage />
    </PublicOnlyRoute>
  );
}
