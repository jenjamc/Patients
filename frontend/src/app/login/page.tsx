import PublicOnlyRoute from "@/shared/components/PublicOnlyRoute";
import LoginPage from "@/views/LoginPage";

export default function LoginRoute() {
  return (
    <PublicOnlyRoute>
      <LoginPage />
    </PublicOnlyRoute>
  );
}
