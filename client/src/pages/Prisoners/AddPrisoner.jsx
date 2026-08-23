import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiSave,
  FiUser,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { motion } from "motion/react";

import DashboardLayout from "../../layouts/DashboardLayout";
import { addPrisoner } from "../../services/prisonerService";

const AddPrisoner = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      status: "In Custody",
      bailStatus: "Pending",
    },
  });

  const onSubmit = async (data) => {
    try {
      await addPrisoner({
        ...data,
        name: data.name.trim(),
        prisonerId: data.prisonerId.trim(),
        caseNumber: data.caseNumber.trim(),
        FIRNumber: data.FIRNumber.trim(),
        courtName: data.courtName.trim(),
      });

      toast.success(
        "Prisoner record added successfully."
      );

      navigate("/prisoners");
    } catch (error) {
      console.error(
        "Failed to add prisoner:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to add prisoner record."
      );
    }
  };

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

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#c89b5b]">
                Case records
              </p>

              <h1 className="mt-2 text-4xl">
                Add prisoner
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#7f8790]">
                Create a new undertrial prisoner record.
                Enter the available information accurately.
              </p>

            </div>

            <div className="hidden items-center gap-2 text-xs text-[#68717b] sm:flex">
              <FiUser size={14} />
              New record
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
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-5xl"
        >

          {/* Personal information */}

          <section className="surface rounded-xl">

            <div className="border-b border-[#2a2e33] px-5 py-5 sm:px-6">

              <h2 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                Personal information
              </h2>

              <p className="mt-1 text-xs text-[#68717b]">
                Basic identifying information for the prisoner.
              </p>

            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

              {/* Prisoner ID */}

              <div>

                <label
                  htmlFor="prisonerId"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Prisoner ID
                </label>

                <input
                  id="prisonerId"
                  type="text"
                  placeholder="e.g. UTP-1042"
                  className="field"
                  {...register("prisonerId", {
                    required:
                      "Prisoner ID is required",
                  })}
                />

                {errors.prisonerId && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.prisonerId.message}
                  </p>
                )}

              </div>

              {/* Name */}

              <div>

                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Full name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Enter full name"
                  className="field"
                  {...register("name", {
                    required:
                      "Full name is required",
                  })}
                />

                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.name.message}
                  </p>
                )}

              </div>

              {/* Age */}

              <div>

                <label
                  htmlFor="age"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Age
                </label>

                <input
                  id="age"
                  type="number"
                  min="18"
                  placeholder="Enter age"
                  className="field"
                  {...register("age", {
                    valueAsNumber: true,
                    min: {
                      value: 18,
                      message:
                        "Age must be 18 or above",
                    },
                  })}
                />

                {errors.age && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.age.message}
                  </p>
                )}

              </div>

              {/* Gender */}

              <div>

                <label
                  htmlFor="gender"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Gender
                </label>

                <select
                  id="gender"
                  className="field"
                  {...register("gender")}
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

              {/* State */}

              <div>

                <label
                  htmlFor="state"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  State
                </label>

                <input
                  id="state"
                  type="text"
                  placeholder="State"
                  className="field"
                  {...register("state")}
                />

              </div>

              {/* District */}

              <div>

                <label
                  htmlFor="district"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  District
                </label>

                <input
                  id="district"
                  type="text"
                  placeholder="District"
                  className="field"
                  {...register("district")}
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
                Details related to the current criminal case.
              </p>

            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

              {/* Case number */}

              <div>

                <label
                  htmlFor="caseNumber"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Case number
                </label>

                <input
                  id="caseNumber"
                  type="text"
                  placeholder="e.g. CR-2026-182"
                  className="field"
                  {...register("caseNumber", {
                    required:
                      "Case number is required",
                  })}
                />

                {errors.caseNumber && (
                  <p className="mt-1.5 text-xs text-[#df7a7a]">
                    {errors.caseNumber.message}
                  </p>
                )}

              </div>

              {/* FIR */}

              <div>

                <label
                  htmlFor="FIRNumber"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  FIR number
                </label>

                <input
                  id="FIRNumber"
                  type="text"
                  placeholder="Enter FIR number"
                  className="field"
                  {...register("FIRNumber")}
                />

              </div>

              {/* Court */}

              <div className="sm:col-span-2">

                <label
                  htmlFor="courtName"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Court
                </label>

                <input
                  id="courtName"
                  type="text"
                  placeholder="Name of the court"
                  className="field"
                  {...register("courtName")}
                />

              </div>

              {/* Arrest date */}

              <div>

                <label
                  htmlFor="arrestDate"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Arrest date
                </label>

                <input
                  id="arrestDate"
                  type="date"
                  className="field"
                  {...register("arrestDate")}
                />

              </div>

              {/* Next hearing */}

              <div>

                <label
                  htmlFor="nextHearingDate"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Next hearing date
                </label>

                <input
                  id="nextHearingDate"
                  type="date"
                  className="field"
                  {...register("nextHearingDate")}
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
                Record the current custody and bail status.
              </p>

            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

              {/* Custody status */}

              <div>

                <label
                  htmlFor="status"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Custody status
                </label>

                <select
                  id="status"
                  className="field"
                  {...register("status")}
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

              {/* Bail */}

              <div>

                <label
                  htmlFor="bailStatus"
                  className="mb-2 block text-sm font-medium text-[#b7bec5]"
                >
                  Bail status
                </label>

                <select
                  id="bailStatus"
                  className="field"
                  {...register("bailStatus")}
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
              to="/prisoners"
              className="btn-secondary inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >

              <FiSave size={16} />

              {isSubmitting
                ? "Saving..."
                : "Save prisoner"}

            </button>

          </div>

        </motion.form>

      </div>

    </DashboardLayout>
  );
};

export default AddPrisoner;