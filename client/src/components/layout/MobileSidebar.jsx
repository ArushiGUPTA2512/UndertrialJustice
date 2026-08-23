import {
  FiBriefcase,
  FiFileText,
  FiGrid,
  FiUsers,
  FiX,
  FiActivity,
} from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";

import { NavLink } from "react-router-dom";

const MobileSidebar = ({
  open,
  onClose,
}) => {
  if (!open) {
    return null;
  }

  const items = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: FiGrid,
    },
    {
      label: "Prisoners",
      path: "/prisoners",
      icon: FiUsers,
    },
    {
      label: "Cases",
      path: "/cases",
      icon: FiBriefcase,
    },
    {
      label: "Hearings",
      path: "/hearings",
      icon: FiActivity,
    },
    {
      label: "Legal Aid",
      path: "/lawyers",
      icon: FaBalanceScale,
    },
    {
      label: "Documents",
      path: "/documents",
      icon: FiFileText,
    },
  ];

  return (
    <div className="fixed inset-0 z-[90] lg:hidden">

      {/* Overlay */}

      <button
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />

      {/* Drawer */}

      <aside className="relative flex h-full w-[280px] flex-col border-r border-[#2a2e33] bg-[#14171a]">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-[#2a2e33] px-5 py-5">

          <div>

            <p className="text-base font-semibold text-[#e7e3da]">
              NyayaSetu
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-[#68717b]">
              Undertrial justice
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#737b84] transition-colors hover:bg-[#20242a] hover:text-[#ddd8cf]"
            aria-label="Close navigation"
          >
            <FiX size={18} />
          </button>

        </div>

        {/* Navigation */}

        <nav className="flex-1 overflow-y-auto px-3 py-6">

          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#68717b]">
            Navigation
          </p>

          <div className="space-y-1">

            {items.map((item) => {

              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg border px-3 py-3 text-sm transition-colors ${
                      isActive
                        ? "border-[#3a342b] bg-[#211f1b] text-[#e7e3da]"
                        : "border-transparent text-[#929aa3] hover:bg-[#1c2024] hover:text-[#ddd8cf]"
                    }`
                  }
                >

                  <Icon size={17} />

                  <span>
                    {item.label}
                  </span>

                </NavLink>
              );

            })}

          </div>

        </nav>

        {/* Footer */}

        <div className="border-t border-[#2a2e33] px-5 py-4">

          <p className="text-[11px] leading-5 text-[#59616a]">
            NyayaSetu provides authorised access to
            case-management information.
          </p>

        </div>

      </aside>

    </div>
  );
};

export default MobileSidebar;