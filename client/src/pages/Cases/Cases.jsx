import { useEffect, useMemo, useState } from "react";
import {
  FiBriefcase,
  FiCalendar,
  FiChevronRight,
  FiClock,
  FiFilter,
  FiSearch,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import { getPrisoners } from "../../services/prisonerService";

const Cases = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const loadCases = async () => {
    try {
      setLoading(true);

      const response = await getPrisoners();

      const data = Array.isArray(response)
        ? response
        : response?.data;

      setRecords(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.error(
        "Unable to load cases:",
        error
      );

      toast.error(
        "Unable to load case records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCases();
  }, []);

  const cases = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    return records.filter((record) => {
      const matchesSearch =
        !query ||
        [
          record.caseNumber,
          record.FIRNumber,
          record.name,
          record.prisonerId,
          record.courtName,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value)
              .toLowerCase()
              .includes(query)
          );

      const matchesStatus =
        status === "All" ||
        record.status === status;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    records,
    search,
    status,
  ]);

  const summary = useMemo(() => {
    const active = records.filter(
      (item) =>
        item.status !== "Released"
    ).length;

    const pendingBail =
      records.filter(
        (item) =>
          item.bailStatus === "Pending"
      ).length;

    const upcoming =
      records.filter(
        (item) =>
          item.nextHearingDate
      ).length;

    return {
      total: records.length,
      active,
      pendingBail,
      upcoming,
    };
  }, [records]);

  const formatDate = (date) => {
    if (!date) {
      return "Not scheduled";
    }

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return "Not scheduled";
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

  return (
    <DashboardLayout>

      <div className="page-enter">

        <PageHeader
          eyebrow="Case management"
          title="Cases"
          description="Review active case records, upcoming hearings and bail status from one workspace."
        />

        {/* Summary */}

        <section className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryItem
            label="Total cases"
            value={summary.total}
            icon={FiBriefcase}
          />

          <SummaryItem
            label="Active"
            value={summary.active}
            icon={FiClock}
          />

          <SummaryItem
            label="Bail pending"
            value={summary.pendingBail}
            icon={FiFilter}
          />

          <SummaryItem
            label="Hearings recorded"
            value={summary.upcoming}
            icon={FiCalendar}
          />

        </section>

        {/* Case list */}

        <section className="surface mt-5 overflow-hidden rounded-xl">

          {/* Toolbar */}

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
                  placeholder="Search case, FIR, prisoner or court..."
                  className="field pl-10"
                />

              </div>

              <select
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target.value
                  )
                }
                className="field w-full py-2.5 text-sm lg:w-44"
              >
                <option value="All">
                  All status
                </option>

                <option value="In Custody">
                  In custody
                </option>

                <option value="Released">
                  Released
                </option>

                <option value="Transferred">
                  Transferred
                </option>
              </select>

            </div>

          </div>

          {/* Heading */}

          <div className="flex items-center justify-between border-b border-[#2a2e33] px-5 py-4">

            <div>

              <p className="text-sm font-medium text-[#ddd8cf]">
                Case register
              </p>

              <p className="mt-1 text-xs text-[#68717b]">
                {cases.length} records
              </p>

            </div>

          </div>

          {/* Loading */}

          {loading && (
            <div className="px-5 py-16 text-center">

              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#343a40] border-t-[#c89b5b]" />

              <p className="mt-4 text-sm text-[#737b84]">
                Loading cases...
              </p>

            </div>
          )}

          {/* Empty */}

          {!loading &&
            cases.length === 0 && (
              <div className="px-5 py-16 text-center">

                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[#30353b] bg-[#191c1f] text-[#737b84]">
                  <FiBriefcase size={19} />
                </div>

                <p className="mt-4 text-sm font-medium text-[#cdd2d7]">
                  No cases found
                </p>

                <p className="mt-1 text-xs text-[#68717b]">
                  Try changing your search or filter.
                </p>

              </div>
            )}

          {/* Desktop */}

          {!loading &&
            cases.length > 0 && (
              <div className="hidden overflow-x-auto md:block">

                <table className="w-full min-w-[850px]">

                  <thead>

                    <tr className="border-b border-[#2a2e33] bg-[#15181b]">

                      <th className="px-5 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Case
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Undertrial
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Court
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Bail
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Next hearing
                      </th>

                      <th className="px-5 py-3 text-right text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Open
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-[#2a2e33]">

                    {cases.map((item) => (
                      <motion.tr
                        key={
                          item._id ||
                          item.caseNumber
                        }
                        initial={{
                          opacity: 0,
                        }}
                        animate={{
                          opacity: 1,
                        }}
                        className="group hover:bg-[#161a1e]"
                      >

                        <td className="px-5 py-4">

                          <p className="text-sm font-medium text-[#ddd8cf]">
                            {item.caseNumber ||
                              "Case not recorded"}
                          </p>

                          <p className="mt-1 text-[11px] text-[#68717b]">
                            FIR{" "}
                            {item.FIRNumber ||
                              "—"}
                          </p>

                        </td>

                        <td className="px-4 py-4">

                          <Link
                            to={`/prisoners/${item._id}`}
                            className="text-sm text-[#b7bec5] hover:text-[#c89b5b]"
                          >
                            {item.name ||
                              "Unnamed"}
                          </Link>

                          <p className="mt-1 text-[11px] text-[#68717b]">
                            {item.prisonerId ||
                              "No ID"}
                          </p>

                        </td>

                        <td className="px-4 py-4">

                          <p className="max-w-[190px] truncate text-sm text-[#b7bec5]">
                            {item.courtName ||
                              "Not recorded"}
                          </p>

                          <p className="mt-1 text-[11px] text-[#68717b]">
                            {item.district ||
                              item.state ||
                              "Location unavailable"}
                          </p>

                        </td>

                        <td className="px-4 py-4">

                          <span
                            className={
                              item.bailStatus ===
                              "Granted"
                                ? "status status-granted"
                                : item.bailStatus ===
                                  "Rejected"
                                ? "status status-rejected"
                                : "status status-pending"
                            }
                          >
                            {item.bailStatus ||
                              "Pending"}
                          </span>

                        </td>

                        <td className="px-4 py-4">

                          <div className="flex items-center gap-2 text-sm text-[#b7bec5]">

                            <FiCalendar
                              size={14}
                              className="text-[#68717b]"
                            />

                            {formatDate(
                              item.nextHearingDate
                            )}

                          </div>

                        </td>

                        <td className="px-5 py-4 text-right">

                          <Link
                            to={`/prisoners/${item._id}`}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs text-[#8f979f] transition-colors hover:bg-[#252a2f] hover:text-[#c89b5b]"
                          >
                            View
                            <FiChevronRight
                              size={14}
                            />
                          </Link>

                        </td>

                      </motion.tr>
                    ))}

                  </tbody>

                </table>

              </div>
            )}

          {/* Mobile */}

          {!loading &&
            cases.length > 0 && (
              <div className="divide-y divide-[#2a2e33] md:hidden">

                {cases.map((item) => (
                  <div
                    key={
                      item._id ||
                      item.caseNumber
                    }
                    className="p-4"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <div>

                        <p className="text-sm font-medium text-[#ddd8cf]">
                          {item.caseNumber ||
                            "Case not recorded"}
                        </p>

                        <p className="mt-1 text-xs text-[#737b84]">
                          {item.name ||
                            "Unnamed prisoner"}
                        </p>

                      </div>

                      <span
                        className={
                          item.bailStatus ===
                          "Granted"
                            ? "status status-granted"
                            : item.bailStatus ===
                              "Rejected"
                            ? "status status-rejected"
                            : "status status-pending"
                        }
                      >
                        {item.bailStatus ||
                          "Pending"}
                      </span>

                    </div>

                    <div className="mt-4 space-y-2 rounded-lg border border-[#252a2f] bg-[#15181b] p-3">

                      <CaseDetail
                        label="Court"
                        value={
                          item.courtName ||
                          "Not recorded"
                        }
                      />

                      <CaseDetail
                        label="FIR"
                        value={
                          item.FIRNumber ||
                          "Not recorded"
                        }
                      />

                      <CaseDetail
                        label="Next hearing"
                        value={formatDate(
                          item.nextHearingDate
                        )}
                      />

                    </div>

                    <Link
                      to={`/prisoners/${item._id}`}
                      className="mt-3 flex items-center justify-center gap-1 rounded-lg border border-[#30353b] px-3 py-2.5 text-xs text-[#b7bec5] hover:bg-[#20242a]"
                    >
                      Open case
                      <FiChevronRight
                        size={14}
                      />
                    </Link>

                  </div>
                ))}

              </div>
            )}

        </section>

      </div>

    </DashboardLayout>
  );
};

const SummaryItem = ({
  label,
  value,
  icon: Icon,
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

const CaseDetail = ({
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

export default Cases;  