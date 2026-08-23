import { useEffect, useMemo, useState } from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiFilter,
  FiPlus,
  FiSearch,
  FiUser,
} from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";

import {
  getLegalAidRequests,
} from "../../services/legalAidService";

const LegalAid = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const loadRequests = async () => {
    try {
      setLoading(true);

      const response =
        await getLegalAidRequests();

      const data = Array.isArray(response)
        ? response
        : response?.data;

      setRequests(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.error(
        "Unable to load legal aid requests:",
        error
      );

      toast.error(
        "Unable to load legal aid requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    return requests.filter((request) => {
      const prisoner = request.prisoner;

      const matchesSearch =
        !query ||
        [
          prisoner?.name,
          prisoner?.prisonerId,
          prisoner?.caseNumber,
          request.requestType,
          request.status,
          request.priority,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value)
              .toLowerCase()
              .includes(query)
          );

      const matchesFilter =
        filter === "All" ||
        request.status === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [
    requests,
    search,
    filter,
  ]);

  const pendingCount = requests.filter(
    (request) =>
      request.status === "Pending"
  ).length;

  const reviewCount = requests.filter(
    (request) =>
      request.status === "Under Review"
  ).length;

  const assignedCount = requests.filter(
    (request) =>
      request.status === "Assigned"
  ).length;

  return (
    <DashboardLayout>

      <div className="page-enter">

        <PageHeader
          eyebrow="Legal services"
          title="Legal Aid"
          description="Review and coordinate legal assistance requests for undertrial prisoners."
        />

        {/* Top action */}

        <div className="mt-6 flex justify-end">

          <Link
            to="/legal-aid/new"
            className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium"
          >
            <FiPlus size={14} />
            New request
          </Link>

        </div>

        {/* Overview */}

        <section className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

          <OverviewCard
            icon={FaBalanceScale}
            label="Total requests"
            value={requests.length}
          />

          <OverviewCard
            icon={FiBriefcase}
            label="Pending"
            value={pendingCount}
          />

          <OverviewCard
            icon={FiUser}
            label="Under review"
            value={reviewCount}
          />

          <OverviewCard
            icon={FiArrowRight}
            label="Assigned"
            value={assignedCount}
          />

        </section>

        {/* Requests */}

        <section className="surface mt-5 overflow-hidden rounded-xl">

          {/* Header */}

          <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

            <div>

              <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                Legal aid requests
              </h2>

              <p className="mt-1 text-xs leading-5 text-[#68717b]">
                Requests submitted for legal assistance,
                bail support and UTRC coordination.
              </p>

            </div>

          </div>

          {/* Filters */}

          <div className="border-b border-[#2a2e33] p-4 sm:p-5">

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

              <div className="relative w-full lg:max-w-md">

                <FiSearch
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68717b]"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Search requests..."
                  className="field pl-10"
                />

              </div>

              <div className="flex items-center gap-2">

                <FiFilter
                  size={14}
                  className="text-[#68717b]"
                />

                <select
                  value={filter}
                  onChange={(event) =>
                    setFilter(
                      event.target.value
                    )
                  }
                  className="field w-full py-2.5 text-sm sm:w-44"
                >

                  <option value="All">
                    All statuses
                  </option>

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Under Review">
                    Under Review
                  </option>

                  <option value="Assigned">
                    Assigned
                  </option>

                  <option value="Resolved">
                    Resolved
                  </option>

                  <option value="Rejected">
                    Rejected
                  </option>

                </select>

              </div>

            </div>

          </div>

          {/* Loading */}

          {loading && (
            <div className="px-5 py-16 text-center">

              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#343a40] border-t-[#c89b5b]" />

              <p className="mt-4 text-sm text-[#737b84]">
                Loading requests...
              </p>

            </div>
          )}

          {/* Empty */}

          {!loading &&
            filteredRequests.length === 0 && (
              <div className="px-5 py-16 text-center">

                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[#30353b] bg-[#191c1f] text-[#737b84]">
                  <FaBalanceScale size={19} />
                </div>

                <p className="mt-4 text-sm font-medium text-[#cdd2d7]">
                  No legal aid requests
                </p>

                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#68717b]">
                  Create a request or change the
                  current search and filter.
                </p>

                <Link
                  to="/legal-aid/new"
                  className="mt-5 inline-flex items-center gap-2 text-xs text-[#c89b5b] hover:text-[#d7ad72]"
                >
                  Create first request
                  <FiArrowRight size={13} />
                </Link>

              </div>
            )}

          {/* Desktop */}

          {!loading &&
            filteredRequests.length > 0 && (
              <div className="hidden overflow-x-auto md:block">

                <table className="w-full min-w-[900px]">

                  <thead>

                    <tr className="border-b border-[#2a2e33] bg-[#15181b]">

                      <th className="px-5 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Request
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Undertrial
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Priority
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Status
                      </th>

                      <th className="px-5 py-3 text-right text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Created
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-[#2a2e33]">

                    {filteredRequests.map(
                      (request) => (
                        <motion.tr
                          key={request._id}
                          initial={{
                            opacity: 0,
                          }}
                          animate={{
                            opacity: 1,
                          }}
                          className="group hover:bg-[#161a1e]"
                        >

                          {/* Request */}

                          <td className="px-5 py-4">

                            <div className="flex items-start gap-3">

                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a342b] bg-[#211f1b] text-[#c89b5b]">
                                <FaBalanceScale
                                  size={15}
                                />
                              </div>

                              <div>

                               <Link
                                  to={`/legal-aid/${request._id}`}
                                  className="text-sm font-medium text-[#ddd8cf] transition-colors hover:text-[#c89b5b]"
                                >
                                  {request.requestType}
                                </Link>

                                <p className="mt-1 max-w-[300px] truncate text-[11px] text-[#68717b]">
                                  {request.description}
                                </p>

                              </div>

                            </div>

                          </td>

                          {/* Prisoner */}

                          <td className="px-4 py-4">

                            <Link
                              to={`/prisoners/${request.prisoner?._id}`}
                              className="text-sm text-[#b7bec5] hover:text-[#c89b5b]"
                            >
                              {request.prisoner?.name ||
                                "Unknown"}
                            </Link>

                            <p className="mt-1 text-[11px] text-[#68717b]">
                              {request.prisoner?.prisonerId ||
                                "No ID"}
                            </p>

                          </td>

                          {/* Priority */}

                          <td className="px-4 py-4">

                            <PriorityBadge
                              priority={
                                request.priority
                              }
                            />

                          </td>

                          {/* Status */}

                          <td className="px-4 py-4">

                            <StatusBadge
                              status={
                                request.status
                              }
                            />

                          </td>

                          {/* Created */}

                          <td className="px-5 py-4 text-right">

                            <p className="text-xs text-[#8f979f]">
                              {formatDate(
                                request.createdAt
                              )}
                            </p>

                          </td>

                        </motion.tr>
                      )
                    )}

                  </tbody>

                </table>

              </div>
            )}

          {/* Mobile */}

          {!loading &&
            filteredRequests.length > 0 && (
              <div className="divide-y divide-[#2a2e33] md:hidden">

                {filteredRequests.map(
                  (request) => (
                    <div
                      key={request._id}
                      className="p-4"
                    >

                      <div className="flex items-start gap-3">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a342b] bg-[#211f1b] text-[#c89b5b]">
                          <FaBalanceScale size={15} />
                        </div>

                        <div className="min-w-0">

                          <p className="text-sm font-medium text-[#ddd8cf]">
                            {request.requestType}
                          </p>

                          <p className="mt-1 text-xs text-[#68717b]">
                            {request.prisoner?.name ||
                              "Unknown"}
                          </p>

                        </div>

                      </div>

                      <div className="mt-4 space-y-3 rounded-lg border border-[#252a2f] bg-[#15181b] p-3">

                        <Detail
                          label="Prisoner ID"
                          value={
                            request.prisoner?.prisonerId ||
                            "Not available"
                          }
                        />

                        <Detail
                          label="Priority"
                          value={
                            request.priority
                          }
                        />

                        <Detail
                          label="Status"
                          value={
                            request.status
                          }
                        />

                        <Detail
                          label="Created"
                          value={formatDate(
                            request.createdAt
                          )}
                        />

                      </div>

                    </div>
                  )
                )}

              </div>
            )}

        </section>

      </div>

    </DashboardLayout>
  );
};

const OverviewCard = ({
  icon: Icon,
  label,
  value,
}) => {
  return (
    <div className="surface rounded-xl p-4">

      <div className="flex items-center justify-between">

        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
          {label}
        </p>

        <Icon
          size={15}
          className="text-[#c89b5b]"
        />

      </div>

      <p className="mt-3 text-2xl font-semibold text-[#ddd8cf]">
        {value}
      </p>

    </div>
  );
};

const PriorityBadge = ({
  priority,
}) => {
  const classes = {
    Urgent: "status status-rejected",
    High: "status status-pending",
    Medium: "status status-neutral",
    Low: "status status-neutral",
  };

  return (
    <span
      className={
        classes[priority] ||
        "status status-neutral"
      }
    >
      {priority || "Medium"}
    </span>
  );
};

const StatusBadge = ({
  status,
}) => {
  const classes = {
    Pending: "status status-pending",
    "Under Review":
      "status status-neutral",
    Assigned: "status status-granted",
    Resolved: "status status-granted",
    Rejected: "status status-rejected",
  };

  return (
    <span
      className={
        classes[status] ||
        "status status-neutral"
      }
    >
      {status || "Pending"}
    </span>
  );
};

const Detail = ({
  label,
  value,
}) => {
  return (
    <div className="flex justify-between gap-4">

      <span className="text-[10px] uppercase tracking-wide text-[#68717b]">
        {label}
      </span>

      <span className="max-w-[65%] truncate text-right text-xs text-[#b7bec5]">
        {value}
      </span>

    </div>
  );
};

const formatDate = (date) => {
  if (!date) {
    return "—";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "—";
  }

  return parsed.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

export default LegalAid;