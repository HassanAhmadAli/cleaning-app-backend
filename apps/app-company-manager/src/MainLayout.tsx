import { Outlet, useNavigate } from "react-router";
import { useEffect } from "react";
export function MainLayout() {
  return (
    <div className="grid max-w-[100vw] gap-4 p-4">

      <div className="flex h-full w-full flex-col">
        <nav>
          {"<AppNavigationMenu />"}
        </nav>
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
      <footer>
        {"<AppFooter />"}
      </footer>
    </div>
  );
}
