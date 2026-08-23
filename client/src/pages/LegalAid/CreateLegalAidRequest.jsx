import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiCheckCircle,
} from "react-icons/fi";
import { FaBalanceScale } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  createLegalAidRequest,
} from "../../services/legalAidService";

import {
  getPrisoners,
} from "../../services/prisonerService";

const CreateLegalAidRequest = () => {
  const navigate = useNavigate();

  const [prisoners, setPrisoners] =
    useState([]);

  const [loadingPrisoners, setLoadingPrisoners] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    prisoner: "",
    requestType: "",
    priority: "Medium",
    description: "",
  });

  const loadPrisoners = async () => {
    try {
      setLoadingPrisoners(true);

      const response =
        await getPrisoners();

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
        "Unable to load prisoners:",
        error
      );

      toast.error(
        "Unable to load prisoner records."
      );
    } finally {
      setLoadingPrisoners(false);
    }
  };

  useEffect(() => {
    loadPrisoners();
  }, []);

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    if (
      !form.prisoner ||
      !form.requestType ||
      !form.description.trim()
    ) {
      toast.error(
        "Please complete all required fields."
      );

      return;
    }

    try {
      setLoading(true);

      await createLegalAidRequest({
        prisoner: form.prisoner,
        requestType:
          form.requestType,
        priority: form.priority,
        description:
          form.description.trim(),
      });

      toast.success(
        "Legal aid request created."
      );

      navigate("/legal-aid");
    } catch (error) {
      console.error(
        "Create legal aid request:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to create request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>

      <div className="page-enter max-w-3xl">

        <Link
          to="/legal-aid"
          className="mb-5 inline-flex items-center gap-2 text-xs text-[#7f8790] transition-colors hover:text-[#c89b5b]"
        >
          <FiArrowLeft size={14} />
          Back to Legal Aid
        </Link>

        <div className="mb-7">

          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c89b5b]">
            Legal services
          </p>

          <h1 className="mt-2 text-3xl">
            New legal aid request
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#737b84]">
            Record a request for legal assistance
            and connect it to an undertrial's case.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="surface rounded-xl"
        >

          <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3a342b] bg-[#211f1b] text-[#c89b5b]">
                <FaBalanceScale size={16} />
              </div>

              <div>

                <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                  Request details
                </h2>

                <p className="mt-1 text-xs text-[#68717b]">
                  Fields marked with * are required.
                </p>

              </div>

            </div>

          </div>

          <div className="space-y-6 p-5 sm:p-6">

            {/* Undertrial */}

            <div>

              <label
                htmlFor="prisoner"
                className="label"
              >
                Undertrial *
              </label>

              <select
                id="prisoner"
                name="prisoner"
                value={form.prisoner}
                onChange={handleChange}
                disabled={loadingPrisoners}
                className="field"
              >

                <option value="">
                  {loadingPrisoners
                    ? "Loading undertrials..."
                    : "Select an undertrial"}
                </option>

                {prisoners.map(
                  (prisoner) => (
                    <option
                      key={prisoner._id}
                      value={prisoner._id}
                    >
                      {prisoner.name ||
                        "Unnamed"}{" "}
                      —{" "}
                      {prisoner.prisonerId ||
                        "No ID"}
                    </option>
                  )
                )}

              </select>

              <p className="mt-1.5 text-[11px] text-[#68717b]">
                Select the undertrial connected
                to this legal-aid request.
              </p>

            </div>

            {/* Request type */}

            <div>

              <label
                htmlFor="requestType"
                className="label"
              >
                Request type *
              </label>

              <select
                id="requestType"
                name="requestType"
                value={form.requestType}
                onChange={handleChange}
                className="field"
              >

                <option value="">
                  Select assistance required
                </option>

                <option value="Legal Representation">
                  Legal Representation
                </option>

                <option value="Bail Assistance">
                  Bail Assistance
                </option>

                <option value="UTRC Assistance">
                  UTRC Assistance
                </option>

                <option value="Legal Information">
                  Legal Information
                </option>

              </select>

            </div>

            {/* Priority */}

            <div>

              <label
                htmlFor="priority"
                className="label"
              >
                Priority
              </label>

              <select
                id="priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="field"
              >

                <option value="Low">
                  Low
                </option>

                <option value="Medium">
                  Medium
                </option>

                <option value="High">
                  High
                </option>

                <option value="Urgent">
                  Urgent
                </option>

              </select>

            </div>

            {/* Description */}

            <div>

              <label
                htmlFor="description"
                className="label"
              >
                Description *
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={6}
                placeholder="Describe the legal assistance required..."
                className="field resize-none"
              />

              <p className="mt-1.5 text-[11px] text-[#68717b]">
                Keep the description factual and
                relevant to the request.
              </p>

            </div>

          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#2a2e33] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">

            <Link
              to="/legal-aid"
              className="btn-secondary px-5 py-2.5 text-center text-sm"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={
                loading ||
                loadingPrisoners
              }
              className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >

              <FiCheckCircle size={15} />

              {loading
                ? "Creating..."
                : "Create request"}

            </button>

          </div>

        </form>

      </div>

    </DashboardLayout>
  );
};

export default CreateLegalAidRequest;