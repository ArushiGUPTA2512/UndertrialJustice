import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  FiBriefcase,
  FiClock,
  FiFileText,
  FiUsers,
} from "react-icons/fi";

import { motion } from "motion/react";

import DashboardLayout from "../../layouts/DashboardLayout";

import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/dashboard/StatCard";
import CaseOverview from "../../components/dashboard/CaseOverview";
import UpcomingHearings from "../../components/dashboard/UpcomingHearings";

import { getPrisoners } from "../../services/prisonerService";

const Dashboard = () => {
  const [prisoners, setPrisoners] =
    useState([]);

  useEffect(() => {
    const loadPrisoners = async () => {
      try {
        const data =
          await getPrisoners();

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

        setPrisoners([]);
      }
    };

    loadPrisoners();
  }, []);

  const metrics = useMemo(() => {

    const pendingBail =
      prisoners.filter(
        (item) =>
          item.bailStatus === "Pending"
      ).length;

    const activeCases =
      prisoners.filter(
        (item) =>
          item.status !== "Released"
      ).length;

    const legalAid =
      prisoners.filter(
        (item) =>
          !item.lawyerId
      ).length;

    return {
      total: prisoners.length,
      pendingBail,
      activeCases,
      legalAid,
    };

  }, [prisoners]);

  return (
    <DashboardLayout>

      <div className="page-enter">

        <PageHeader
          eyebrow="Overview"
          title="Dashboard"
          description="Review prisoner records, case status, legal-aid needs and upcoming activity."
        />

        {/* Summary */}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            label="Undertrials"
            value={metrics.total}
            note="Records in the prisoner registry"
            icon={FiUsers}
          />

          <StatCard
            label="Bail pending"
            value={metrics.pendingBail}
            note="Cases awaiting a recorded decision"
            icon={FiClock}
          />

          <StatCard
            label="Active cases"
            value={metrics.activeCases}
            note="Records not marked as released"
            icon={FiBriefcase}
          />

          <StatCard
            label="Legal aid needed"
            value={metrics.legalAid}
            note="No lawyer currently linked"
            icon={FiFileText}
          />

        </section>

        {/* Overview */}

        <section className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_.75fr]">

          <CaseOverview />

          <UpcomingHearings />

        </section>

        {/* Attention + Activity */}

        <section className="mt-5 grid gap-5 lg:grid-cols-2">

          <motion.section
            initial={{
              opacity: 0,
              y: 6,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="surface rounded-xl p-5 sm:p-6"
          >

            <div className="border-b border-[#2a2e33] pb-4">

              <h2 className="text-xl">
                Attention required
              </h2>

              <p className="mt-1 text-xs muted">
                Records that may require review.
              </p>

            </div>

            <div className="divide-y divide-[#2a2e33]">

              {[
                [
                  "Bail application",
                  "Documents may be required",
                  "UTP-1042",
                ],
                [
                  "Legal representation",
                  "Lawyer not assigned",
                  "UTP-3081",
                ],
                [
                  "Hearing",
                  "Date requires confirmation",
                  "UTP-4412",
                ],
              ].map(
                ([title, detail, id]) => (
                  <div
                    key={id}
                    className="flex items-start justify-between gap-4 py-4"
                  >

                    <div>

                      <p className="text-sm font-medium text-[#ddd8cf]">
                        {title}
                      </p>

                      <p className="mt-1 text-xs text-[#737b84]">
                        {detail}
                      </p>

                    </div>

                    <span className="text-xs text-[#c89b5b]">
                      {id}
                    </span>

                  </div>
                )
              )}

            </div>

          </motion.section>

          <motion.section
            initial={{
              opacity: 0,
              y: 6,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.05,
            }}
            className="surface rounded-xl p-5 sm:p-6"
          >

            <div className="border-b border-[#2a2e33] pb-4">

              <h2 className="text-xl">
                Recent activity
              </h2>

              <p className="mt-1 text-xs muted">
                Recent changes in this workspace.
              </p>

            </div>

            <div className="divide-y divide-[#2a2e33]">

              {[
                [
                  "Today, 10:42",
                  "Prisoner record updated",
                  "UTP-1042",
                ],
                [
                  "Yesterday, 16:20",
                  "Bail document uploaded",
                  "CR-2026-182",
                ],
                [
                  "Yesterday, 11:05",
                  "Hearing date recorded",
                  "CR-2026-241",
                ],
              ].map(
                ([time, action, reference]) => (
                  <div
                    key={`${time}-${reference}`}
                    className="py-4"
                  >

                    <div className="flex items-center justify-between gap-4">

                      <p className="text-sm text-[#b7bec5]">
                        {action}
                      </p>

                      <span className="text-[10px] text-[#68717b]">
                        {time}
                      </span>

                    </div>

                    <p className="mt-1 text-xs text-[#737b84]">
                      {reference}
                    </p>

                  </div>
                )
              )}

            </div>

          </motion.section>

        </section>

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;