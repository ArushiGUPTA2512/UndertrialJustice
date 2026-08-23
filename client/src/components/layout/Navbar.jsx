import { useState } from "react";
import {
  FiBell,
  FiMenu,
  FiSearch,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import MobileSidebar from "./MobileSidebar";

const Navbar = () => {
  const { user } = useAuth();

  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#2a2e33] bg-[#111315]/95 px-4 sm:px-6 lg:px-8">

        {/* Left */}

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="rounded-lg border border-[#30353b] p-2 text-[#9aa1aa] transition-colors hover:bg-[#1c2024] lg:hidden"
            aria-label="Open navigation"
          >
            <FiMenu size={19} />
          </button>

          <div className="relative hidden sm:block">

            <FiSearch
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
            />

            <input
              className="field w-64 py-2 pl-9 text-xs md:w-80"
              placeholder="Search cases or prisoners"
              aria-label="Search cases or prisoners"
            />

          </div>

          <div className="hidden lg:block">

            <p className="text-xs text-[#68717b]">
              Case management workspace
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-3">

          <button
            type="button"
            className="relative rounded-lg border border-[#30353b] p-2.5 text-[#9aa1aa] transition-colors hover:bg-[#1c2024]"
            aria-label="Notifications"
          >

            <FiBell size={17} />

            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#c89b5b]" />

          </button>

          <div className="hidden h-7 w-px bg-[#30353b] sm:block" />

          <div className="flex items-center gap-2.5">

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3a3f45] bg-[#20242a] text-sm font-semibold text-[#c89b5b]">
              {user?.name
                ?.charAt(0)
                ?.toUpperCase() || "U"}
            </div>

            <div className="hidden sm:block">

              <p className="max-w-32 truncate text-sm font-medium text-[#ddd8cf]">
                {user?.name || "User"}
              </p>

              <p className="text-[11px] text-[#737b84]">
                {user?.role || "User"}
              </p>

            </div>

          </div>

        </div>

      </header>

      <MobileSidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

    </>
  );
};

export default Navbar;