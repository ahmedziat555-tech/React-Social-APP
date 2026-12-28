import { Outlet } from "react-router";
import Navbarr from "../components/Navbar";

export default function Layout() {
  return (
    <>
      <Navbarr userName="Ahmed Ziat" />
      <Outlet />
    </>
  );
}
