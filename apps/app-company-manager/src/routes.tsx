import "@/index.css";
import { Routes, Route } from "react-router";
import { Page404 } from "@/pages/404";
import { MainLayout } from "@/MainLayout";
import { Signup } from "./pages/signup";

export const AppRoutes = function () {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="signup" element={<Signup />}></Route>
        <Route path="*" element={<Page404 />}></Route>
      </Route>
    </Routes>
  );
}
