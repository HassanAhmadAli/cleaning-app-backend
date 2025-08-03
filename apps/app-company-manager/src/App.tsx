import { ThemeProvider } from "@/components/theme-provider"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { AppRoutes } from "@/routes";
import { } from "@spark/lib-shared/frontend"
// NumberFromStringSchema.parse("1234")
const queryClient = new QueryClient();
export const App = function () {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="@spark/app-company-manager:ui-theme">
        <AppRoutes />
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  )
}