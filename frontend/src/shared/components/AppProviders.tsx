"use client";

import { AuthProvider } from "@/shared/context/AuthContext";
import { ThemeProvider, useTheme } from "@/shared/context/ThemeContext";
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type Props = {
  children: React.ReactNode;
};

function SkeletonProvider({ children }: Props) {
  const { skeleton } = useTheme();

  return (
    <SkeletonTheme
      baseColor={skeleton.baseColor}
      highlightColor={skeleton.highlightColor}
    >
      {children}
    </SkeletonTheme>
  );
}

export default function AppProviders({ children }: Props) {
  return (
    <ThemeProvider>
      <SkeletonProvider>
        <AuthProvider>{children}</AuthProvider>
      </SkeletonProvider>
    </ThemeProvider>
  );
}
