const config = {
  backendUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  apiRoutes: {
    login: "/auth/login",
    register: "/auth/register",
    me: "/auth/me",
    patients: "/patients",
  },
  storageKeys: {
    accessToken: "accessToken",
    user: "user",
  },
};

export default config;
