import { useEffect, useMemo, useState } from "react";
import {
  FiFilter,
  FiPlus,
  FiRefreshCw,
  FiSearch,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import PrisonerTable from "../../components/prisoners/PrisonerTable";
import DeleteModal from "../../components/prisoners/DeleteModal";

import {
  deletePrisoner,
  getPrisoners,
} from "../../services/prisonerService";

const Prisoners = () => {
  const [prisoners, setPrisoners] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [bailFilter, setBailFilter] = useState("All");

  const [deleteId, setDeleteId] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchPrisoners = async () => {
    try {
      setLoading(true);

      const response = await getPrisoners();

      const data = Array.isArray(response)
        ? response
        : response?.data;

      setPrisoners(
        Array.isArray(data)
          ? data
          : []
      );
    } catch (error) {
      console.error(
        "Failed to fetch prisoners:",
        error
      );

      toast.error(
        "Unable to load prisoner records."
      );

      setPrisoners([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrisoners();
  }, []);

  const filteredPrisoners = useMemo(() => {
    const value = search
      .trim()
      .toLowerCase();

    return prisoners.filter((prisoner) => {
      const matchesSearch =
        !value ||
        [
          prisoner.prisonerId,
          prisoner.name,
          prisoner.caseNumber,
          prisoner.FIRNumber,
          prisoner.courtName,
          prisoner.prisonName,
          prisoner.state,
          prisoner.district,
        ]
          .filter(Boolean)
          .some((field) =>
            String(field)
              .toLowerCase()
              .includes(value)
          );

      const matchesStatus =
        statusFilter === "All" ||
        prisoner.status === statusFilter;

      const matchesBail =
        bailFilter === "All" ||
        prisoner.bailStatus === bailFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesBail
      );
    });
  }, [
    prisoners,
    search,
    statusFilter,
    bailFilter,
  ]);

  const handleDeleteRequest = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      setDeleting(true);

      await deletePrisoner(deleteId);

      toast.success(
        "Prisoner record deleted."
      );

      setDeleteOpen(false);
      setDeleteId(null);

      await fetchPrisoners();
    } catch (error) {
      console.error(
        "Failed to delete prisoner:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to delete the record."
      );
    } finally {
      setDeleting(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setBailFilter("All");
  };

  const hasFilters =
    search ||
    statusFilter !== "All" ||
    bailFilter !== "All";

  return (
    <DashboardLayout>

      <div className="page-enter">

        <PageHeader
          eyebrow="Case records"
          title="Prisoners"
          description="Review and manage undertrial prisoner records and their current case information."
          action={
            <Link
              to="/prisoners/add"
              className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold"
            >
              <FiPlus size={16} />
              Add prisoner
            </Link>
          }
        />

        {/* Registry */}

        <section className="surface mt-7 overflow-hidden rounded-xl">

          {/* Toolbar */}

          <div className="border-b border-[#2a2e33] p-4 sm:p-5">

            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

              {/* Search */}

              <div className="relative w-full xl:max-w-md">

                <FiSearch
                  size={17}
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
                  placeholder="Search by name, case number, FIR..."
                  className="field pl-10"
                />

              </div>

              {/* Filters */}

              <div className="flex flex-wrap items-center gap-2">

                <div className="flex items-center gap-2 text-xs text-[#737b84]">
                  <FiFilter size={14} />
                  Filters
                </div>

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(
                      event.target.value
                    )
                  }
                  className="field w-auto min-w-[135px] py-2 text-xs"
                  aria-label="Filter by custody status"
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

                <select
                  value={bailFilter}
                  onChange={(event) =>
                    setBailFilter(
                      event.target.value
                    )
                  }
                  className="field w-auto min-w-[135px] py-2 text-xs"
                  aria-label="Filter by bail status"
                >
                  <option value="All">
                    All bail status
                  </option>

                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Granted">
                    Granted
                  </option>

                  <option value="Rejected">
                    Rejected
                  </option>
                </select>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-lg px-3 py-2 text-xs text-[#c89b5b] transition-colors hover:bg-[#211f1b]"
                  >
                    Clear
                  </button>
                )}

                <button
                  type="button"
                  onClick={fetchPrisoners}
                  disabled={loading}
                  className="rounded-lg border border-[#30353b] p-2.5 text-[#8b939c] transition-colors hover:bg-[#20242a] hover:text-[#ddd8cf] disabled:opacity-50"
                  aria-label="Refresh prisoner records"
                  title="Refresh"
                >
                  <FiRefreshCw
                    size={15}
                    className={
                      loading
                        ? "animate-spin"
                        : ""
                    }
                  />
                </button>

              </div>

            </div>

          </div>

          {/* Table heading */}

          <div className="flex flex-col gap-1 border-b border-[#2a2e33] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-2">

              <FiUsers
                size={16}
                className="text-[#c89b5b]"
              />

              <p className="text-sm font-medium text-[#ddd8cf]">
                Prisoner registry
              </p>

            </div>

            <p className="text-xs text-[#68717b]">
              Showing{" "}
              <span className="text-[#aeb5bd]">
                {filteredPrisoners.length}
              </span>{" "}
              of{" "}
              <span className="text-[#aeb5bd]">
                {prisoners.length}
              </span>{" "}
              records
            </p>

          </div>

          {/* Table */}

          <PrisonerTable
            prisoners={filteredPrisoners}
            loading={loading}
            onDelete={handleDeleteRequest}
          />

        </section>

      </div>

      {/* Delete modal */}

      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => {
          if (!deleting) {
            setDeleteOpen(false);
            setDeleteId(null);
          }
        }}
        onConfirm={handleDelete}
        loading={deleting}
      />

    </DashboardLayout>
  );
};

export default Prisoners;