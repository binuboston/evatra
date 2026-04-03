import { useThemeClass } from "@/hooks/useThemeClass";
import { AppRouter } from "@/app/router";

export function App() {
  useThemeClass();

  return <AppRouter />;
}
