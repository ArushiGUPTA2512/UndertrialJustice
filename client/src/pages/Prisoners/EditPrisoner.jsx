import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiSave,
  FiUser,
} from "react-icons/fi";
import { motion } from "motion/react";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  getPrisonerById,
  updatePrisoner,
} from "../../services/prisonerService";

const EditPrisoner = () => {
  const { id } = useParams();
  const navigate = useNavigate();

    const formatDateForInput = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return parsedDate.toISOString().split("T")[0];
  };
  const [formData, setFormData] = useState({
    prisonerId: "",
    name: "",
    age: "",
    gender: "",
    state: "",
    district: "",
    caseNumber: "",
    FIRNumber: "",
    courtName: "",
    arrestDate: "",
    nextHearingDate: "",
    status: "In Custody",
    bailStatus: "Pending",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadPrisoner = async () => {
      try {
        setLoading(true);

        const response =
          await getPrisonerById(id);

        const prisoner =
          response?.data || response;

        setFormData({
          prisonerId:
            prisoner?.prisonerId || "",
          name:
            prisoner?.name || "",
          age:
            prisoner?.age ?? "",
          gender:
            prisoner?.gender || "",
          state:
            prisoner?.state || "",
          district:
            prisoner?.district || "",
          caseNumber:
            prisoner?.caseNumber || "",
          FIRNumber:
            prisoner?.FIRNumber || "",
          courtName:
            prisoner?.courtName || "",
          arrestDate:
            formatDateForInput(
              prisoner?.arrestDate
            ),
          nextHearingDate:
            formatDateForInput(
              prisoner?.nextHearingDate
            ),
          status:
            prisoner?.status ||
            "In Custody",
          bailStatus:
            prisoner?.bailStatus ||
            "Pending",
        });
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

    if (id) {
      loadPrisoner();
    }
  }, [id, navigate]);


  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      toast.error(
        "Full name is required."
      );
      return;
    }

    if (!formData.prisonerId.trim()) {
      toast.error(
        "Prisoner ID is required."
      );
      return;
    }

    if (!formData.caseNumber.trim()) {
      toast.error(
        "Case number is required."
      );
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...formData,
        prisonerId:
          formData.prisonerId.trim(),
        name:
          formData.name.trim(),
        caseNumber:
          formData.caseNumber.trim(),
        FIRNumber:
          formData.FIRNumber.trim(),
        courtName:
          formData.courtName.trim(),
        age:
          formData.age === ""
            ? undefined
            : Number(formData.age),
      };

      await updatePrisoner(
        id,
        payload
      );

      toast.success(
        "Prisoner record updated."
      );

      navigate(`/prisoners/${id}`);
    } catch (error) {
      console.error(
        "Failed to update prisoner:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update prisoner record."
      );
    } finally {
      setSaving(false);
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

  return (
    <DashboardLayout>

      <div className="page-enter">

        {/* Header */}

        <div className="mb-7">

          <Link
            to={`/prisoners/${id}`}
            className="mb-5 inline-flex items-center gap-2 text-xs text-[#7f8790] transition-colors hover:text-[#c89b5b]"
          >
            <FiArrowLeft size={14} />
            Back to record
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c89b5b]">
                Case records
              </p>

              <h1 className="mt-2 text-4xl">
                Edit prisoner
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#7f8790]">
                Update the information recorded for this
                undertrial prisoner.
              </p>

            </div>

            <div className="hidden items-center gap-2 text-xs text-[#68717b] sm:flex">
              <FiUser size={14} />
              {formData.prisonerId ||
                "Record"}
            </div>

          </div>

        </div>

        {/* Form */}

        <motion.form
          initial={{
            opacity: 0,
            y: 6,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.22,
          }}
          onSubmit={handleSubmit}
          className="max-w-5xl"
        >

          {/* Personal information */}

          <section className="surface rounded-xl">

            <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

              <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                Personal information
              </h2>

              <p className="mt-1 text-xs text-[#68717b]">
                Basic information associated with this record.
              </p>

            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

              <div>
                <label
                  htmlFor="prisonerId"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Prisoner ID
                </label>

                <input
                  id="prisonerId"
                  name="prisonerId"
                  type="text"
                  value={formData.prisonerId}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Full name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="age"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Age
                </label>

                <input
                  id="age"
                  name="age"
                  type="number"
                  min="18"
                  value={formData.age}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="gender"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Gender
                </label>

                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="field"
                >
                  <option value="">
                    Select gender
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Female">
                    Female
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  State
                </label>

                <input
                  id="state"
                  name="state"
                  type="text"
                  value={formData.state}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="district"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  District
                </label>

                <input
                  id="district"
                  name="district"
                  type="text"
                  value={formData.district}
                  onChange={handleChange}
                  className="field"
                />
              </div>

            </div>

          </section>

          {/* Case information */}

          <section className="surface mt-5 rounded-xl">

            <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

              <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                Case information
              </h2>

              <p className="mt-1 text-xs text-[#68717b]">
                Court and case details associated with the prisoner.
              </p>

            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

              <div>
                <label
                  htmlFor="caseNumber"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Case number
                </label>

                <input
                  id="caseNumber"
                  name="caseNumber"
                  type="text"
                  value={formData.caseNumber}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="FIRNumber"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  FIR number
                </label>

                <input
                  id="FIRNumber"
                  name="FIRNumber"
                  type="text"
                  value={formData.FIRNumber}
                  onChange={handleChange}
                  className="field"
                />
              </div>

              <div className="sm:col-span-2">

                <label
                  htmlFor="courtName"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Court
                </label>

                <input
                  id="courtName"
                  name="courtName"
                  type="text"
                  value={formData.courtName}
                  onChange={handleChange}
                  className="field"
                />

              </div>

              <div>

                <label
                  htmlFor="arrestDate"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Arrest date
                </label>

                <input
                  id="arrestDate"
                  name="arrestDate"
                  type="date"
                  value={formData.arrestDate}
                  onChange={handleChange}
                  className="field"
                />

              </div>

              <div>

                <label
                  htmlFor="nextHearingDate"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Next hearing date
                </label>

                <input
                  id="nextHearingDate"
                  name="nextHearingDate"
                  type="date"
                  value={formData.nextHearingDate}
                  onChange={handleChange}
                  className="field"
                />

              </div>

            </div>

          </section>

          {/* Status */}

          <section className="surface mt-5 rounded-xl">

            <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

              <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                Current status
              </h2>

              <p className="mt-1 text-xs text-[#68717b]">
                Update custody and bail information.
              </p>

            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

              <div>

                <label
                  htmlFor="status"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Custody status
                </label>

                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="field"
                >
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

              <div>

                <label
                  htmlFor="bailStatus"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Bail status
                </label>

                <select
                  id="bailStatus"
                  name="bailStatus"
                  value={formData.bailStatus}
                  onChange={handleChange}
                  className="field"
                >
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

              </div>

            </div>

          </section>

          {/* Actions */}

          <div className="flex flex-col-reverse gap-2 py-6 sm:flex-row sm:justify-end">

            <Link
              to={`/prisoners/${id}`}
              className="btn-secondary inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >

              <FiSave size={16} />

              {saving
                ? "Saving changes..."
                : "Save changes"}

            </button>

          </div>

        </motion.form>

      </div>

    </DashboardLayout>
  );
};

export default EditPrisoner;