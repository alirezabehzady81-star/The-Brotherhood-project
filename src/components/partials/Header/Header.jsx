import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiHeart, FiUser, FiMenu, FiX } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi2";

const links = [
  { to: "/", label: "صفحه نخست" },
  { to: "/courses", label: "دوره ها" },
  { to: "/teachers", label: "اساتید" },
  { to: "/ArticlesNews", label: "اخبار و مقالات" },
  { to: "/contact", label: "تماس با ما" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header dir="rtl" className="w-full bg-[#F7F7F7]">
      <div className="mx-auto flex h-20 max-w-360 items-center justify-between px-4 sm:px-8 lg:h-30 lg:px-24">
        <Link to={"/"}>
<div className="flex w-33.5 h-12.5  ">
<img src="/src/img/logo.svg" alt="" className="" />
</div>
</Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) => 
                    `relative pb-2 text-sm transition-colors hover:text-teal-500 ${
                      isActive ? "font-medium text-slate-900" : "text-slate-700"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-.75 w-12 rounded-full bg-orange-500 blur-[1px]" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <button aria-label="علاقه‌مندی‌ها" className="hidden text-gray-300 transition hover:text-red-400 sm:block">
            <FiHeart className="size-6" />
          </button>

          <button aria-label="سبد خرید" className="relative hidden text-gray-300 transition hover:text-teal-500 sm:block">
            <HiOutlineShoppingBag className="size-6" />
            <span className="absolute -bottom-1 -right-1 flex size-4 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-white">
              0
            </span>
          </button>

          <Link
            to="/Authentication"
            className="flex items-center gap-2 rounded-full bg-[#01CEC9] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-teal-500 sm:px-5"
          >
            <FiUser className="size-4" />
            <span className="hidden sm:inline">حساب کاربری</span>
          </Link>

          <button
            onClick={() => setOpen(!open)}
            aria-label="منو"
            className="text-slate-800 lg:hidden"
          >
            {open ? <FiX className="size-7" /> : <FiMenu className="size-7" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gray-200 bg-white lg:hidden">
          <ul className="flex flex-col p-4">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-sm ${
                      isActive ? "bg-teal-50 font-bold text-teal-600" : "text-slate-700"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
