import { useEffect, useMemo, useState } from "react";
import {
  FiCalendar,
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

const Hearings = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("All");

  const loadHearings = async () => {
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
        "Unable to load hearings:",
        error
      );

      toast.error(
        "Unable to load hearing records."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHearings();
  }, []);

  const hearings = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return records
      .filter((record) => {
        if (!record.nextHearingDate) {
          return false;
        }

        const matchesSearch =
          !query ||
          [
            record.name,
            record.prisonerId,
            record.caseNumber,
            record.FIRNumber,
            record.courtName,
          ]
            .filter(Boolean)
            .some((value) =>
              String(value)
                .toLowerCase()
                .includes(query)
            );

        const hearingDate =
          new Date(
            record.nextHearingDate
          );

        hearingDate.setHours(
          0,
          0,
          0,
          0
        );

        const difference =
          Math.ceil(
            (hearingDate - today) /
              (1000 * 60 * 60 * 24)
          );

        let matchesDate = true;

        if (dateFilter === "Upcoming") {
          matchesDate = difference >= 0;
        }

        if (dateFilter === "Next 7 days") {
          matchesDate =
            difference >= 0 &&
            difference <= 7;
        }

        if (dateFilter === "Past") {
          matchesDate = difference < 0;
        }

        return (
          matchesSearch &&
          matchesDate
        );
      })
      .sort(
        (a, b) =>
          new Date(
            a.nextHearingDate
          ) -
          new Date(
            b.nextHearingDate
          )
      );
  }, [
    records,
    search,
    dateFilter,
  ]);

  const getDaysLabel = (date) => {
    if (!date) {
      return "Date unavailable";
    }

    const hearingDate =
      new Date(date);

    hearingDate.setHours(
      0,
      0,
      0,
      0
    );

    const today = new Date();

    today.setHours(
      0,
      0,
      0,
      0
    );

    const difference = Math.ceil(
      (hearingDate - today) /
        (1000 * 60 * 60 * 24)
    );

    if (difference === 0) {
      return "Today";
    }

    if (difference === 1) {
      return "Tomorrow";
    }

    if (difference > 1) {
      return `In ${difference} days`;
    }

    if (difference === -1) {
      return "Yesterday";
    }

    return `${Math.abs(
      difference
    )} days ago`;
  };

  const formatDate = (date) => {
    if (!date) {
      return "Not scheduled";
    }

    const parsedDate =
      new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return "Not scheduled";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        weekday: "short",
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
          eyebrow="Court schedule"
          title="Hearings"
          description="Keep track of upcoming court dates and the undertrial records connected to them."
        />

        {/* Summary */}

        <section className="mt-7 grid gap-3 sm:grid-cols-3">

          <SummaryCard
            label="Total scheduled"
            value={hearings.length}
            icon={FiCalendar}
          />

          <SummaryCard
            label="Next 7 days"
            value={
              hearings.filter(
                (item) => {
                  const date =
                    new Date(
                      item.nextHearingDate
                    );

                  const today =
                    new Date();

                  today.setHours(
                    0,
                    0,
                    0,
                    0
                  );

                  date.setHours(
                    0,
                    0,
                    0,
                    0
                  );

                  const difference =
                    Math.ceil(
                      (date - today) /
                        (1000 *
                          60 *
                          60 *
                          24)
                    );

                  return (
                    difference >= 0 &&
                    difference <= 7
                  );
                }
              ).length
            }
            icon={FiClock}
          />

          <SummaryCard
            label="Records without date"
            value={
              records.filter(
                (item) =>
                  !item.nextHearingDate
              ).length
            }
            icon={FiFilter}
          />

        </section>

        {/* Hearing register */}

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
                  placeholder="Search prisoner, case, FIR or court..."
                  className="field pl-10"
                />

              </div>

              <div className="flex items-center gap-2">

                <FiFilter
                  size={14}
                  className="text-[#68717b]"
                />

                <select
                  value={dateFilter}
                  onChange={(event) =>
                    setDateFilter(
                      event.target.value
                    )
                  }
                  className="field w-full py-2.5 text-sm sm:w-40"
                >
                  <option value="All">
                    All hearings
                  </option>

                  <option value="Upcoming">
                    Upcoming
                  </option>

                  <option value="Next 7 days">
                    Next 7 days
                  </option>

                  <option value="Past">
                    Past
                  </option>
                </select>

              </div>

            </div>

          </div>

          {/* Heading */}

          <div className="border-b border-[#2a2e33] px-5 py-4">

            <p className="text-sm font-medium text-[#ddd8cf]">
              Hearing register
            </p>

            <p className="mt-1 text-xs text-[#68717b]">
              {hearings.length} scheduled records
            </p>

          </div>

          {/* Loading */}

          {loading && (
            <div className="px-5 py-16 text-center">

              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#343a40] border-t-[#c89b5b]" />

              <p className="mt-4 text-sm text-[#737b84]">
                Loading hearing records...
              </p>

            </div>
          )}

          {/* Empty */}

          {!loading &&
            hearings.length === 0 && (
              <div className="px-5 py-16 text-center">

                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[#30353b] bg-[#191c1f] text-[#737b84]">
                  <FiCalendar size={19} />
                </div>

                <p className="mt-4 text-sm font-medium text-[#cdd2d7]">
                  No hearings found
                </p>

                <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#68717b]">
                  There are no hearing dates matching
                  the current search or filter.
                </p>

              </div>
            )}

          {/* Desktop */}

          {!loading &&
            hearings.length > 0 && (
              <div className="hidden overflow-x-auto md:block">

                <table className="w-full min-w-[850px]">

                  <thead>

                    <tr className="border-b border-[#2a2e33] bg-[#15181b]">

                      <th className="px-5 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Hearing
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Undertrial
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Case
                      </th>

                      <th className="px-4 py-3 text-left text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Court
                      </th>

                      <th className="px-5 py-3 text-right text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
                        Record
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-[#2a2e33]">

                    {hearings.map(
                      (item) => (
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

                            <div className="flex items-start gap-3">

                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a342b] bg-[#211f1b] text-[#c89b5b]">
                                <FiCalendar
                                  size={15}
                                />
                              </div>

                              <div>

                                <p className="text-sm font-medium text-[#ddd8cf]">
                                  {formatDate(
                                    item.nextHearingDate
                                  )}
                                </p>

                                <p
                                  className={
                                    getDaysLabel(
                                      item.nextHearingDate
                                    ) ===
                                    "Today"
                                      ? "mt-1 text-[11px] font-medium text-[#c89b5b]"
                                      : "mt-1 text-[11px] text-[#68717b]"
                                  }
                                >
                                  {getDaysLabel(
                                    item.nextHearingDate
                                  )}
                                </p>

                              </div>

                            </div>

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

                            <p className="text-sm text-[#b7bec5]">
                              {item.caseNumber ||
                                "Not recorded"}
                            </p>

                            <p className="mt-1 text-[11px] text-[#68717b]">
                              FIR{" "}
                              {item.FIRNumber ||
                                "—"}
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

                          <td className="px-5 py-4 text-right">

                            <Link
                              to={`/prisoners/${item._id}`}
                              className="text-xs text-[#8f979f] transition-colors hover:text-[#c89b5b]"
                            >
                              View record
                            </Link>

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
            hearings.length > 0 && (
              <div className="divide-y divide-[#2a2e33] md:hidden">

                {hearings.map(
                  (item) => (
                    <div
                      key={
                        item._id ||
                        item.caseNumber
                      }
                      className="p-4"
                    >

                      <div className="flex items-start gap-3">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3a342b] bg-[#211f1b] text-[#c89b5b]">
                          <FiCalendar
                            size={15}
                          />
                        </div>

                        <div className="min-w-0">

                          <p className="text-sm font-medium text-[#ddd8cf]">
                            {formatDate(
                              item.nextHearingDate
                            )}
                          </p>

                          <p className="mt-1 text-xs text-[#c89b5b]">
                            {getDaysLabel(
                              item.nextHearingDate
                            )}
                          </p>

                        </div>

                      </div>

                      <div className="mt-4 space-y-3 rounded-lg border border-[#252a2f] bg-[#15181b] p-3">

                        <Detail
                          label="Undertrial"
                          value={
                            item.name ||
                            "Unnamed"
                          }
                        />

                        <Detail
                          label="Case"
                          value={
                            item.caseNumber ||
                            "Not recorded"
                          }
                        />

                        <Detail
                          label="FIR"
                          value={
                            item.FIRNumber ||
                            "Not recorded"
                          }
                        />

                        <Detail
                          label="Court"
                          value={
                            item.courtName ||
                            "Not recorded"
                          }
                        />

                      </div>

                      <Link
                        to={`/prisoners/${item._id}`}
                        className="mt-3 block rounded-lg border border-[#30353b] px-3 py-2.5 text-center text-xs text-[#b7bec5] hover:bg-[#20242a]"
                      >
                        Open prisoner record
                      </Link>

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

const SummaryCard = ({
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

export default Hearings;