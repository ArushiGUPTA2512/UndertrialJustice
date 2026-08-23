import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiEdit2,
  FiFileText,
  FiMapPin,
  FiTrash2,
  FiUser,
} from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  deletePrisoner,
  getPrisonerById,
} from "../../services/prisonerService";

import DeleteModal from "../../components/prisoners/DeleteModal";

const ViewPrisoner = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [prisoner, setPrisoner] = useState(null);
  const [loading, setLoading] = useState(true);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadPrisoner = async () => {
    try {
      setLoading(true);

      const response = await getPrisonerById(id);

      const data = response?.data || response;

      setPrisoner(data);
    } catch (error) {
      console.error(
        "Failed to load prisoner:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load prisoner record."
      );

      navigate("/prisoners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadPrisoner();
    }
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not recorded";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not recorded";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  const custodyClass = useMemo(() => {
    if (prisoner?.status === "Released") {
      return "status status-granted";
    }

    if (prisoner?.status === "Transferred") {
      return "status status-neutral";
    }

    return "status status-pending";
  }, [prisoner?.status]);

  const bailClass = useMemo(() => {
    if (prisoner?.bailStatus === "Granted") {
      return "status status-granted";
    }

    if (prisoner?.bailStatus === "Rejected") {
      return "status status-rejected";
    }

    return "status status-pending";
  }, [prisoner?.bailStatus]);

  const handleDelete = async () => {
    try {
      setDeleting(true);

      await deletePrisoner(id);

      toast.success(
        "Prisoner record deleted."
      );

      navigate("/prisoners");
    } catch (error) {
      console.error(
        "Failed to delete prisoner:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to delete prisoner record."
      );
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>

        <div className="flex min-h-[60vh] items-center justify-center">

          <div className="text-center">

            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#343a40] border-t-[#c89b5b]" />

            <p className="mt-4 text-sm text-[#737b84]">
              Loading prisoner record...
            </p>

          </div>

        </div>

      </DashboardLayout>
    );
  }

  if (!prisoner) {
    return null;
  }

  return (
    <DashboardLayout>

      <div className="page-enter">

        {/* Header */}

        <div className="mb-7">

          <Link
            to="/prisoners"
            className="mb-5 inline-flex items-center gap-2 text-xs text-[#7f8790] transition-colors hover:text-[#c89b5b]"
          >
            <FiArrowLeft size={14} />
            Back to prisoners
          </Link>

          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#3a342b] bg-[#211f1b] text-lg font-semibold text-[#c89b5b]">
                {prisoner.name
                  ?.charAt(0)
                  ?.toUpperCase() || "U"}
              </div>

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c89b5b]">
                  Prisoner record
                </p>

                <h1 className="mt-1 text-4xl">
                  {prisoner.name ||
                    "Unnamed prisoner"}
                </h1>

                <p className="mt-2 text-sm text-[#737b84]">
                  {prisoner.prisonerId ||
                    "No prisoner ID"}
                </p>

              </div>

            </div>

            <div className="flex flex-wrap gap-2">

              <Link
                to={`/prisoners/edit/${id}`}
                className="btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium"
              >
                <FiEdit2 size={15} />
                Edit record
              </Link>

              <button
                type="button"
                onClick={() =>
                  setDeleteOpen(true)
                }
                className="inline-flex items-center gap-2 rounded-lg border border-[#4b3030] bg-[#241b1b] px-4 py-2.5 text-sm font-medium text-[#d47b7b] transition-colors hover:bg-[#2d2020]"
              >
                <FiTrash2 size={15} />
                Delete
              </button>

            </div>

          </div>

        </div>

        {/* Status row */}

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

          <div className="surface rounded-xl p-4">

            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
              Custody
            </p>

            <div className="mt-2">
              <span className={custodyClass}>
                {prisoner.status ||
                  "In Custody"}
              </span>
            </div>

          </div>

          <div className="surface rounded-xl p-4">

            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
              Bail
            </p>

            <div className="mt-2">
              <span className={bailClass}>
                {prisoner.bailStatus ||
                  "Pending"}
              </span>
            </div>

          </div>

          <div className="surface rounded-xl p-4">

            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
              Case number
            </p>

            <p className="mt-2 text-sm text-[#ddd8cf]">
              {prisoner.caseNumber ||
                "Not recorded"}
            </p>

          </div>

          <div className="surface rounded-xl p-4">

            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#68717b]">
              Next hearing
            </p>

            <p className="mt-2 text-sm text-[#ddd8cf]">
              {formatDate(
                prisoner.nextHearingDate
              )}
            </p>

          </div>

        </section>

        {/* Main content */}

        <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]">

          {/* Left */}

          <div className="space-y-5">

            {/* Personal information */}

            <motion.section
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="surface rounded-xl"
            >

              <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

                <div className="flex items-center gap-2">

                  <FiUser
                    size={16}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                    Personal information
                  </h2>

                </div>

              </div>

              <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">

                <InfoItem
                  label="Full name"
                  value={prisoner.name}
                />

                <InfoItem
                  label="Age"
                  value={
                    prisoner.age
                      ? `${prisoner.age} years`
                      : null
                  }
                />

                <InfoItem
                  label="Gender"
                  value={prisoner.gender}
                />

                <InfoItem
                  label="Prisoner ID"
                  value={prisoner.prisonerId}
                />

                <InfoItem
                  label="State"
                  value={prisoner.state}
                />

                <InfoItem
                  label="District"
                  value={prisoner.district}
                />

              </div>

            </motion.section>

            {/* Case information */}

            <motion.section
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.04,
              }}
              className="surface rounded-xl"
            >

              <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

                <div className="flex items-center gap-2">

                  <FaBalanceScale
                    size={16}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                    Case information
                  </h2>

                </div>

              </div>

              <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">

                <InfoItem
                  label="Case number"
                  value={prisoner.caseNumber}
                />

                <InfoItem
                  label="FIR number"
                  value={prisoner.FIRNumber}
                />

                <InfoItem
                  label="Court"
                  value={prisoner.courtName}
                  fullWidth
                />

                <InfoItem
                  label="Arrest date"
                  value={formatDate(
                    prisoner.arrestDate
                  )}
                />

                <InfoItem
                  label="Next hearing"
                  value={formatDate(
                    prisoner.nextHearingDate
                  )}
                />

              </div>

            </motion.section>

          </div>

          {/* Right */}

          <div className="space-y-5">

            {/* Important dates */}

            <motion.section
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.08,
              }}
              className="surface rounded-xl"
            >

              <div className="border-b border-[#2a2e33] px-5 py-5">

                <div className="flex items-center gap-2">

                  <FiCalendar
                    size={16}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                    Important dates
                  </h2>

                </div>

              </div>

              <div className="divide-y divide-[#2a2e33]">

                <TimelineItem
                  label="Arrest"
                  value={formatDate(
                    prisoner.arrestDate
                  )}
                />

                <TimelineItem
                  label="Next hearing"
                  value={formatDate(
                    prisoner.nextHearingDate
                  )}
                  highlight
                />

                <TimelineItem
                  label="Record created"
                  value={formatDate(
                    prisoner.createdAt
                  )}
                />

                <TimelineItem
                  label="Last updated"
                  value={formatDate(
                    prisoner.updatedAt
                  )}
                />

              </div>

            </motion.section>

            {/* Location */}

            <motion.section
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.12,
              }}
              className="surface rounded-xl p-5"
            >

              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#343a40] bg-[#20242a] text-[#c89b5b]">
                  <FiMapPin size={16} />
                </div>

                <div>

                  <p className="text-xs uppercase tracking-[0.1em] text-[#68717b]">
                    Location
                  </p>

                  <p className="mt-2 text-sm text-[#ddd8cf]">
                    {prisoner.district ||
                      "District not recorded"}
                  </p>

                  <p className="mt-1 text-xs text-[#737b84]">
                    {prisoner.state ||
                      "State not recorded"}
                  </p>

                </div>

              </div>

            </motion.section>

            {/* Documents placeholder */}

            <motion.section
              initial={{
                opacity: 0,
                y: 5,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.16,
              }}
              className="surface rounded-xl p-5"
            >

              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#343a40] bg-[#20242a] text-[#c89b5b]">
                  <FiFileText size={16} />
                </div>

                <div className="min-w-0">

                  <p className="text-sm font-medium text-[#ddd8cf]">
                    Case documents
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#737b84]">
                    Documents associated with this case
                    will appear here when the document
                    module is connected.
                  </p>

                  <Link
                    to="/documents"
                    className="mt-4 inline-flex text-xs font-medium text-[#c89b5b] hover:text-[#d3aa6f]"
                  >
                    Open documents
                  </Link>

                </div>

              </div>

            </motion.section>

          </div>

        </div>

        {/* Justice journey entry */}

        <section className="mt-5 rounded-xl border border-[#3a342b] bg-[#191815] p-5 sm:p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c89b5b]">
                Justice journey
              </p>

              <h2 className="mt-2 font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                Follow the case from custody to resolution.
              </h2>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-[#737b84]">
                Hearings, bail applications, legal assistance,
                documents and important case events will be
                brought together here.
              </p>

            </div>

            <button
              type="button"
              disabled
              className="rounded-lg border border-[#38342d] px-4 py-2.5 text-xs font-medium text-[#6f6a61] disabled:cursor-not-allowed"
            >
              Justice Journey
            </button>

          </div>

        </section>

      </div>

      <DeleteModal
        isOpen={deleteOpen}
        onClose={() => {
          if (!deleting) {
            setDeleteOpen(false);
          }
        }}
        onConfirm={handleDelete}
        loading={deleting}
      />

    </DashboardLayout>
  );
};

const InfoItem = ({
  label,
  value,
  fullWidth = false,
}) => {
  return (
    <div
      className={
        fullWidth
          ? "sm:col-span-2"
          : ""
      }
    >

      <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#68717b]">
        {label}
      </p>

      <p className="mt-1.5 break-words text-sm text-[#cdd2d7]">
        {value || "Not recorded"}
      </p>

    </div>
  );
};

const TimelineItem = ({
  label,
  value,
  highlight = false,
}) => {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">

      <p className="text-xs text-[#737b84]">
        {label}
      </p>

      <p
        className={
          highlight
            ? "text-right text-xs font-medium text-[#c89b5b]"
            : "text-right text-xs text-[#b7bec5]"
        }
      >
        {value}
      </p>

    </div>
  );
};

export default ViewPrisoner;