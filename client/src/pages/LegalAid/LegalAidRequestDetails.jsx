import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiClock,
  FiFileText,
    FiUser,
} from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";
import {
  Link,
  useParams,
} from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getLegalAidRequestById,
} from "../../services/legalAidService";

const LegalAidRequestDetails = () => {
  const { id } = useParams();

  const [request, setRequest] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const loadRequest = async () => {
    try {
      setLoading(true);

      const response =
        await getLegalAidRequestById(id);

      setRequest(
        response?.data || null
      );
    } catch (error) {
      console.error(
        "Unable to load request:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load request."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequest();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[50vh] items-center justify-center">

          <div className="text-center">

            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#343a40] border-t-[#c89b5b]" />

            <p className="mt-4 text-sm text-[#737b84]">
              Loading request...
            </p>

          </div>

        </div>
      </DashboardLayout>
    );
  }

  if (!request) {
    return (
      <DashboardLayout>
        <div className="page-enter">

          <Link
            to="/legal-aid"
            className="inline-flex items-center gap-2 text-xs text-[#7f8790] hover:text-[#c89b5b]"
          >
            <FiArrowLeft size={14} />
            Back to Legal Aid
          </Link>

          <div className="surface mt-6 rounded-xl p-10 text-center">

            <FaBalanceScale
              size={25}
              className="mx-auto text-[#68717b]"
            />

            <h2 className="mt-4 text-lg font-semibold text-[#ddd8cf]">
              Request not found
            </h2>

            <p className="mt-2 text-xs text-[#68717b]">
              The legal aid request could not be found.
            </p>

          </div>

        </div>
      </DashboardLayout>
    );
  }

  const prisoner =
    request.prisoner;

  return (
    <DashboardLayout>

      <div className="page-enter max-w-5xl">

        {/* Back */}

        <Link
          to="/legal-aid"
          className="inline-flex items-center gap-2 text-xs text-[#7f8790] hover:text-[#c89b5b]"
        >
          <FiArrowLeft size={14} />
          Back to Legal Aid
        </Link>

        {/* Header */}

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c89b5b]">
              Legal aid request
            </p>

            <h1 className="mt-2 text-2xl font-semibold text-[#ddd8cf]">
              {request.requestType}
            </h1>

            <p className="mt-2 text-xs text-[#68717b]">
              Request ID: {request._id}
            </p>

          </div>

          <StatusBadge
            status={request.status}
          />

        </div>

        {/* Main grid */}

        <div className="mt-7 grid gap-5 lg:grid-cols-[1.5fr_1fr]">

          {/* Left */}

          <div className="space-y-5">

            {/* Request information */}

            <section className="surface rounded-xl">

              <div className="border-b border-[#2a2e33] px-5 py-4">

                <div className="flex items-center gap-2">

                  <FiFileText
                    size={15}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="text-sm font-semibold text-[#ddd8cf]">
                    Request information
                  </h2>

                </div>

              </div>

              <div className="grid gap-5 p-5 sm:grid-cols-2">

                <Info
                  label="Request type"
                  value={
                    request.requestType
                  }
                />

                <Info
                  label="Priority"
                  value={
                    request.priority
                  }
                />

                <Info
                  label="Status"
                  value={
                    request.status
                  }
                />

                <Info
                  label="Created"
                  value={formatDate(
                    request.createdAt
                  )}
                />

              </div>

            </section>

            {/* Description */}

            <section className="surface rounded-xl">

              <div className="border-b border-[#2a2e33] px-5 py-4">

                <div className="flex items-center gap-2">

                  <FiFileText
                    size={15}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="text-sm font-semibold text-[#ddd8cf]">
                    Request description
                  </h2>

                </div>

              </div>

              <div className="p-5">

                <p className="whitespace-pre-wrap text-sm leading-7 text-[#aab1b8]">
                  {request.description}
                </p>

              </div>

            </section>

            {/* Case information */}

            <section className="surface rounded-xl">

              <div className="border-b border-[#2a2e33] px-5 py-4">

                <div className="flex items-center gap-2">

                  <FiBriefcase
                    size={15}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="text-sm font-semibold text-[#ddd8cf]">
                    Case information
                  </h2>

                </div>

              </div>

              <div className="grid gap-5 p-5 sm:grid-cols-2">

                <Info
                  label="Case number"
                  value={
                    prisoner?.caseNumber ||
                    "Not available"
                  }
                />

                <Info
                  label="FIR number"
                  value={
                    prisoner?.FIRNumber ||
                    "Not available"
                  }
                />

                <Info
                  label="Court"
                  value={
                    prisoner?.courtName ||
                    "Not available"
                  }
                />

                <Info
                  label="Bail status"
                  value={
                    prisoner?.bailStatus ||
                    "Not available"
                  }
                />

              </div>

            </section>

          </div>

          {/* Right */}

          <div className="space-y-5">

            {/* Undertrial */}

            <section className="surface rounded-xl">

              <div className="border-b border-[#2a2e33] px-5 py-4">

                <div className="flex items-center gap-2">

                  <FiUser
                    size={15}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="text-sm font-semibold text-[#ddd8cf]">
                    Undertrial
                  </h2>

                </div>

              </div>

              <div className="p-5">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#343a40] bg-[#20242a] text-sm font-semibold text-[#c89b5b]">
                    {prisoner?.name
                      ?.charAt(0)
                      ?.toUpperCase() ||
                      "U"}
                  </div>

                  <div>

                    <p className="text-sm font-medium text-[#ddd8cf]">
                      {prisoner?.name ||
                        "Unknown"}
                    </p>

                    <p className="mt-1 text-xs text-[#68717b]">
                      {prisoner?.prisonerId ||
                        "No prisoner ID"}
                    </p>

                  </div>

                </div>

                {prisoner?._id && (
                  <Link
                    to={`/prisoners/${prisoner._id}`}
                    className="mt-5 block rounded-lg border border-[#30353b] px-4 py-2.5 text-center text-xs text-[#aab1b8] transition-colors hover:bg-[#20242a] hover:text-[#c89b5b]"
                  >
                    View prisoner record
                  </Link>
                )}

              </div>

            </section>

            {/* Assigned lawyer */}

            <section className="surface rounded-xl">

              <div className="border-b border-[#2a2e33] px-5 py-4">

                <div className="flex items-center gap-2">

                  <FaBalanceScale
                    size={15}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="text-sm font-semibold text-[#ddd8cf]">
                    Legal representation
                  </h2>

                </div>

              </div>

              <div className="p-5">

                {request.lawyer ? (
                  <div>

                    <p className="text-sm font-medium text-[#ddd8cf]">
                      {request.lawyer.name}
                    </p>

                    <p className="mt-1 text-xs text-[#68717b]">
                      {request.lawyer.email}
                    </p>

                  </div>
                ) : (
                  <div>

                    <p className="text-sm text-[#aab1b8]">
                      No lawyer assigned
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#68717b]">
                      This request is awaiting legal
                      representation assignment.
                    </p>

                  </div>
                )}

              </div>

            </section>

            {/* Timeline */}

            <section className="surface rounded-xl">

              <div className="border-b border-[#2a2e33] px-5 py-4">

                <div className="flex items-center gap-2">

                  <FiClock
                    size={15}
                    className="text-[#c89b5b]"
                  />

                  <h2 className="text-sm font-semibold text-[#ddd8cf]">
                    Request timeline
                  </h2>

                </div>

              </div>

              <div className="space-y-5 p-5">

                <TimelineItem
                  icon={FiFileText}
                  title="Request created"
                  value={formatDate(
                    request.createdAt
                  )}
                />

                <TimelineItem
                  icon={FiClock}
                  title="Current status"
                  value={
                    request.status
                  }
                />

                {request.assignedAt && (
                  <TimelineItem
                    icon={FiUser}
                    title="Assigned"
                    value={formatDate(
                      request.assignedAt
                    )}
                  />
                )}

                {request.resolvedAt && (
                  <TimelineItem
                    icon={FiCalendar}
                    title="Resolved"
                    value={formatDate(
                      request.resolvedAt
                    )}
                  />
                )}

              </div>

            </section>

          </div>

        </div>

        {/* Next action */}

        <section className="mt-5 rounded-xl border border-[#3a342b] bg-[#191815] p-5">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#c89b5b]">
                Case management
              </p>

              <h2 className="mt-1 text-sm font-semibold text-[#ddd8cf]">
                {request.lawyer
                  ? "Legal support has been assigned."
                  : "This request needs legal support assignment."}
              </h2>

            </div>

            {!request.lawyer && (
              <button
                type="button"
                className="btn-primary px-4 py-2.5 text-xs"
                onClick={() =>
                  toast(
                    "Lawyer assignment will be available in the next step."
                  )
                }
              >
                Assign legal support
              </button>
            )}

          </div>

        </section>

      </div>

    </DashboardLayout>
  );
};

const Info = ({
  label,
  value,
}) => {
  return (
    <div>

      <p className="text-[10px] uppercase tracking-[0.12em] text-[#68717b]">
        {label}
      </p>

      <p className="mt-2 text-sm text-[#b7bec5]">
        {value || "—"}
      </p>

    </div>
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

const TimelineItem = ({
  icon: Icon,
  title,
  value,
}) => {
  return (
    <div className="flex items-start gap-3">

      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#30353b] bg-[#191c1f] text-[#c89b5b]">
        <Icon size={13} />
      </div>

      <div>

        <p className="text-xs font-medium text-[#b7bec5]">
          {title}
        </p>

        <p className="mt-1 text-[11px] text-[#68717b]">
          {value}
        </p>

      </div>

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

export default LegalAidRequestDetails;