import {
  FiEdit2,
  FiEye,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import { motion } from "motion/react";

const PrisonerTable = ({
  prisoners = [],
  loading = false,
  onDelete,
}) => {
  const getBailStatusClass = (status) => {
    if (status === "Granted") {
      return "status status-granted";
    }

    if (status === "Rejected") {
      return "status status-rejected";
    }

    return "status status-pending";
  };

  const getCustodyStatusClass = (status) => {
    if (status === "Released") {
      return "status status-granted";
    }

    if (status === "Transferred") {
      return "status status-neutral";
    }

    return "status status-pending";
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* Loading */

  if (loading) {
    return (
      <div className="divide-y divide-[#2a2e33]">

        {[1, 2, 3, 4, 5].map(
          (item) => (
            <div
              key={item}
              className="hidden animate-pulse px-5 py-5 md:grid md:grid-cols-[1.1fr_1.4fr_1.2fr_1fr_1fr_110px] md:items-center md:gap-4"
            >

              <div className="h-3 w-20 rounded bg-[#292e33]" />

              <div className="h-3 w-28 rounded bg-[#292e33]" />

              <div className="h-3 w-24 rounded bg-[#292e33]" />

              <div className="h-5 w-20 rounded bg-[#292e33]" />

              <div className="h-5 w-20 rounded bg-[#292e33]" />

              <div className="h-8 w-24 rounded bg-[#292e33]" />

            </div>
          )
        )}

        <div className="px-5 py-12 text-center md:hidden">

          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#343a40] border-t-[#c89b5b]" />

          <p className="mt-4 text-sm text-[#737b84]">
            Loading prisoner records...
          </p>

        </div>

      </div>
    );
  }

  /* Empty state */

  if (!prisoners.length) {
    return (
      <div className="px-5 py-16 text-center">

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#30353b] bg-[#191c1f] text-[#737b84]">
          <FiUsers size={20} />
        </div>

        <h3 className="mt-4 font-['Inter'] text-sm font-semibold text-[#cdd2d7]">
          No prisoner records found
        </h3>

        <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-[#68717b]">
          There are no records matching the current
          search or filter selection.
        </p>

      </div>
    );
  }

  return (
    <div>

      {/* Desktop table */}

      <div className="hidden overflow-x-auto md:block">

        <table className="w-full min-w-[850px] border-collapse">

          <thead>

            <tr className="border-b border-[#2a2e33] bg-[#15181b]">

              <th className="px-5 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
                Prisoner
              </th>

              <th className="px-4 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
                Case
              </th>

              <th className="px-4 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
                Court
              </th>

              <th className="px-4 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
                Bail
              </th>

              <th className="px-4 py-3.5 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
                Custody
              </th>

              <th className="px-4 py-3.5 text-right text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
                Actions
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-[#2a2e33]">

            {prisoners.map(
              (prisoner) => (
                <motion.tr
                  key={
                    prisoner._id ||
                    prisoner.prisonerId
                  }
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  className="group transition-colors hover:bg-[#161a1e]"
                >

                  {/* Prisoner */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#343a40] bg-[#20242a] text-xs font-semibold text-[#c89b5b]">
                        {prisoner.name
                          ?.charAt(0)
                          ?.toUpperCase() ||
                          "—"}
                      </div>

                      <div className="min-w-0">

                        <Link
                          to={`/prisoners/${prisoner._id}`}
                          className="block truncate text-sm font-medium text-[#ddd8cf] hover:text-[#c89b5b]"
                        >
                          {prisoner.name ||
                            "Unnamed"}
                        </Link>

                        <p className="mt-0.5 text-[11px] text-[#68717b]">
                          {prisoner.prisonerId ||
                            "No ID"}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Case */}

                  <td className="px-4 py-4">

                    <p className="text-sm text-[#b7bec5]">
                      {prisoner.caseNumber ||
                        "—"}
                    </p>

                    <p className="mt-0.5 text-[11px] text-[#68717b]">
                      FIR{" "}
                      {prisoner.FIRNumber ||
                        "—"}
                    </p>

                  </td>

                  {/* Court */}

                  <td className="px-4 py-4">

                    <p className="max-w-[170px] truncate text-sm text-[#b7bec5]">
                      {prisoner.courtName ||
                        "Not recorded"}
                    </p>

                    <p className="mt-0.5 text-[11px] text-[#68717b]">
                      {prisoner.district ||
                        prisoner.state ||
                        "Location not recorded"}
                    </p>

                  </td>

                  {/* Bail */}

                  <td className="px-4 py-4">

                    <span
                      className={getBailStatusClass(
                        prisoner.bailStatus
                      )}
                    >
                      {prisoner.bailStatus ||
                        "Pending"}
                    </span>

                  </td>

                  {/* Custody */}

                  <td className="px-4 py-4">

                    <span
                      className={getCustodyStatusClass(
                        prisoner.status
                      )}
                    >
                      {prisoner.status ||
                        "In Custody"}
                    </span>

                  </td>

                  {/* Actions */}

                  <td className="px-5 py-4">

                    <div className="flex justify-end gap-1 opacity-70 transition-opacity group-hover:opacity-100">

                      <Link
                        to={`/prisoners/${prisoner._id}`}
                        title="View record"
                        className="rounded-lg p-2 text-[#8b939c] transition-colors hover:bg-[#252a2f] hover:text-[#ddd8cf]"
                      >
                        <FiEye size={15} />
                      </Link>

                      <Link
                        to={`/prisoners/edit/${prisoner._id}`}
                        title="Edit record"
                        className="rounded-lg p-2 text-[#8b939c] transition-colors hover:bg-[#252a2f] hover:text-[#c89b5b]"
                      >
                        <FiEdit2 size={15} />
                      </Link>

                      <button
                        type="button"
                        title="Delete record"
                        onClick={() =>
                          onDelete?.(
                            prisoner._id
                          )
                        }
                        className="rounded-lg p-2 text-[#8b939c] transition-colors hover:bg-[#2a1e1e] hover:text-[#df7a7a]"
                      >
                        <FiTrash2 size={15} />
                      </button>

                    </div>

                  </td>

                </motion.tr>
              )
            )}

          </tbody>

        </table>

      </div>

      {/* Mobile records */}

      <div className="divide-y divide-[#2a2e33] md:hidden">

        {prisoners.map(
          (prisoner) => (
            <div
              key={
                prisoner._id ||
                prisoner.prisonerId
              }
              className="p-4"
            >

              <div className="flex items-start justify-between gap-3">

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#343a40] bg-[#20242a] text-xs font-semibold text-[#c89b5b]">
                    {prisoner.name
                      ?.charAt(0)
                      ?.toUpperCase() ||
                      "—"}
                  </div>

                  <div className="min-w-0">

                    <Link
                      to={`/prisoners/${prisoner._id}`}
                      className="block truncate text-sm font-medium text-[#ddd8cf]"
                    >
                      {prisoner.name ||
                        "Unnamed"}
                    </Link>

                    <p className="mt-0.5 text-[11px] text-[#68717b]">
                      {prisoner.prisonerId ||
                        "No ID"}
                    </p>

                  </div>

                </div>

                <span
                  className={getBailStatusClass(
                    prisoner.bailStatus
                  )}
                >
                  {prisoner.bailStatus ||
                    "Pending"}
                </span>

              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-[#252a2f] bg-[#15181b] p-3">

                <div>

                  <p className="text-[10px] uppercase tracking-wide text-[#68717b]">
                    Case
                  </p>

                  <p className="mt-1 truncate text-xs text-[#b7bec5]">
                    {prisoner.caseNumber ||
                      "—"}
                  </p>

                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-wide text-[#68717b]">
                    Court
                  </p>

                  <p className="mt-1 truncate text-xs text-[#b7bec5]">
                    {prisoner.courtName ||
                      "—"}
                  </p>

                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-wide text-[#68717b]">
                    Arrested
                  </p>

                  <p className="mt-1 text-xs text-[#b7bec5]">
                    {formatDate(
                      prisoner.arrestDate
                    )}
                  </p>

                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-wide text-[#68717b]">
                    Custody
                  </p>

                  <span
                    className={getCustodyStatusClass(
                      prisoner.status
                    )}
                  >
                    {prisoner.status ||
                      "In Custody"}
                  </span>

                </div>

              </div>

              <div className="mt-3 flex justify-end gap-1">

                <Link
                  to={`/prisoners/${prisoner._id}`}
                  className="rounded-lg border border-[#30353b] p-2 text-[#8b939c] hover:bg-[#20242a]"
                  title="View record"
                >
                  <FiEye size={15} />
                </Link>

                <Link
                  to={`/prisoners/edit/${prisoner._id}`}
                  className="rounded-lg border border-[#30353b] p-2 text-[#8b939c] hover:bg-[#20242a] hover:text-[#c89b5b]"
                  title="Edit record"
                >
                  <FiEdit2 size={15} />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    onDelete?.(
                      prisoner._id
                    )
                  }
                  className="rounded-lg border border-[#30353b] p-2 text-[#8b939c] hover:bg-[#2a1e1e] hover:text-[#df7a7a]"
                  title="Delete record"
                >
                  <FiTrash2 size={15} />
                </button>

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
};

export default PrisonerTable;