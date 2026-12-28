import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
} from "flowbite-react";

import { HiCog, HiLogout, HiViewGrid } from "react-icons/hi";
import { useContext, type MouseEvent } from "react";
import { NavLink, useNavigate } from "react-router";
import { FiHome, FiUser, FiBell, FiMenu } from "react-icons/fi";
import { userDataContext } from "../Context/UserDataContext";
import UselogOut from "../hooks/UselogOut";

const links = [
  { to: "/dashboard", label: "Feed", icon: FiHome, end: true },
  { to: "/user/profile", label: "Profile", icon: FiUser },
  { to: "/user/notifications", label: "Notifications", icon: FiBell },
];

function linkClass(active: boolean) {
  return `flex items-center gap-2 h-10 px-4 rounded-xl font-semibold transition-colors ${
    active
      ? "bg-white text-blue-600 shadow-sm"
      : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
  }`;
}

export default function Navbar() {
  const nav = useNavigate();
  const { userData } = useContext(userDataContext);
  const logout = UselogOut();

  // NavbarBrand renders a normal <a href>, so we stop the browser reload
  // and let react-router change the page instead.
  function go(e: MouseEvent, to: string) {
    e.preventDefault();
    nav(to);
  }

  return (
    <nav className="bg-white border-gray-200 py-2.5 dark:bg-gray-900">
      <div className="flex flex-wrap items-center justify-between  px-4 mx-auto">
        {/* Logo */}
        <a
          href="/dashboard"
          onClick={(e) => go(e, "/dashboard")}
          className="flex items-center"
        >
          <span className="mr-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#002b8f] text-[9px] font-extrabold tracking-tight text-white">
            ROUTE
          </span>

          <span className="self-center whitespace-nowrap text-xl font-bold text-slate-900">
            Route Posts
          </span>
        </a>
        {/* Burger Button */}
        <div className="flex items-center lg:order-2">
          <div className="hidden mt-2 mr-4 sm:inline-block">
            <span />
          </div>
          <Dropdown
            arrowIcon={false}
            inline
            label={
              <span className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-1.5 pr-4">
                <Avatar
                  img={userData?.photo}
                  rounded
                  size="sm"
                  placeholderInitials={userData?.name.split(" ")[0][0]}
                />
                <span className="hidden font-semibold text-slate-800 sm:block">
                  {userData?.name}
                </span>
                <FiMenu size={18} className="text-slate-500" />
              </span>
            }
          >
            <DropdownHeader>
              <span className="block text-sm font-semibold">
                {userData?.name}
              </span>
            </DropdownHeader>
            <DropdownItem onClick={() => nav("/dashboard")} icon={HiViewGrid}>
              Dashboard
            </DropdownItem>
            <DropdownItem onClick={() => nav("/user/setting")} icon={HiCog}>
              Settings
            </DropdownItem>
            <DropdownItem onClick={() => nav("/user/profile")} icon={FiUser}>
              Profile
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem
              className="text-red-600 hover:bg-red-100"
              onClick={logout}
              icon={HiLogout}
            >
              Sign out
            </DropdownItem>
          </Dropdown>
          <button
            data-collapse-toggle="mobile-menu-2"
            type="button"
            className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="mobile-menu-2"
            aria-expanded="true"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <svg
              className="hidden w-6 h-6"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
        {/* Navigation */}
        <div
          className="items-center justify-between w-full lg:flex lg:w-auto lg:order-1"
          id="mobile-menu-2"
        >
          <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0 rounded-2xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-200 dark:bg-slate-50">
            {links.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) => linkClass(isActive)}
                >
                  <Icon size={20} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
