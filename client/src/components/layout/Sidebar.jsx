import {
  FiActivity,
  FiBriefcase,
  FiFileText,
  FiGrid,
  FiLogOut,
  FiSettings,
  FiUsers,
} from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const groups = [
    {
      title: "Main",
      items: [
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
      ],
    },

    {
      title: "Legal services",
      items: [
        {
          label: "Legal Aid",
          path: "/legal-aid",
          icon: FaBalanceScale,
        },
        {
          label: "Documents",
          path: "/documents",
          icon: FiFileText,
        },
      ],
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-[#2a2e33] bg-[#14171a] lg:flex lg:flex-col">

      {/* Brand */}

      <div className="border-b border-[#2a2e33] px-6 py-5">

        <p className="text-xl font-semibold tracking-tight text-[#e7e3da]">
          NyayaSetu
        </p>

        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#78818b]">
          Undertrial justice
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 overflow-y-auto px-3 py-6">

        {groups.map((group) => (
          <div
            key={group.title}
            className="mb-7"
          >

            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#68717b]">
              {group.title}
            </p>

            <div className="space-y-1">

              {group.items.map((item) => {

                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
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

          </div>
        ))}

      </nav>

      {/* User area */}

      <div className="border-t border-[#2a2e33] p-4">

        <div className="mb-3 px-2">

          <p className="truncate text-sm font-medium text-[#ddd8cf]">
            {user?.name || "User"}
          </p>

          <p className="mt-0.5 text-xs text-[#737b84]">
            {user?.role || "User"}
          </p>

        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#929aa3] transition-colors hover:bg-[#241b1b] hover:text-[#df7a7a]"
        >
          <FiLogOut size={17} />
          Sign out
        </button>

        <button
          type="button"
          className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#737b84] transition-colors hover:bg-[#1c2024] hover:text-[#ddd8cf]"
        >
          <FiSettings size={17} />
          Settings
        </button>

      </div>

    </aside>
  );
};

export default Sidebar;