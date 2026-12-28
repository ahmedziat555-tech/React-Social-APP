import { Outlet } from "react-router";
import Navbar from "../../components/Navbar";

export default function UserLayout() {
  return (
    <>
      <Navbar />
      <main className=" min-h-full">
        <Outlet />
      </main>
    </>
  );
}
