import {
  FiArrowRight,
  FiBookOpen,
  FiBriefcase,
  FiChevronRight,
  FiFileText,
  FiShield,
  FiUsers,
} from "react-icons/fi";

import { Link } from "react-router-dom";
import { motion } from "motion/react";

const Landing = () => {
  const features = [
    {
      icon: FiFileText,
      title: "Case information",
      description:
        "Keep important prisoner and case information organised in one place.",
    },
    {
      icon: FiBriefcase,
      title: "Legal assistance",
      description:
        "Help connect undertrial prisoners with lawyers and available legal-aid services.",
    },
    {
      icon: FiBookOpen,
      title: "Rights awareness",
      description:
        "Provide accessible information about rights, bail and relevant legal provisions.",
    },
    {
      icon: FiUsers,
      title: "Support network",
      description:
        "Keep support persons informed about important case updates and proceedings.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#111315] text-[#e7e3da]">

      {/* Navigation */}

      <header className="border-b border-[#2a2e33]">

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">

          <Link
            to="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#3a342b] bg-[#1d1b18] text-[#c89b5b]">
              <FiShield size={17} />
            </div>

            <div>

              <p className="text-base font-semibold tracking-tight">
                NyayaSetu
              </p>

              <p className="hidden text-[9px] uppercase tracking-[0.15em] text-[#68717b] sm:block">
                Undertrial justice
              </p>

            </div>

          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[#929aa3] md:flex">

            <a
              href="#about"
              className="transition-colors hover:text-[#ddd8cf]"
            >
              About
            </a>

            <a
              href="#services"
              className="transition-colors hover:text-[#ddd8cf]"
            >
              Services
            </a>

            <a
              href="#how-it-works"
              className="transition-colors hover:text-[#ddd8cf]"
            >
              How it works
            </a>

          </nav>

          <div className="flex items-center gap-2">

            <Link
              to="/login"
              className="rounded-lg px-3 py-2 text-sm text-[#b4bbc3] transition-colors hover:bg-[#1b1f23] hover:text-[#e7e3da]"
            >
              Sign in
            </Link>

            <Link
              to="/register"
              className="hidden rounded-lg border border-[#3a342b] bg-[#c89b5b] px-4 py-2 text-sm font-medium text-[#17130d] transition-colors hover:bg-[#d3aa6f] sm:block"
            >
              Get started
            </Link>

          </div>

        </div>

      </header>

      {/* Hero */}

      <main>

        <section
          id="about"
          className="border-b border-[#2a2e33]"
        >

          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-28">

            <motion.div
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="max-w-3xl"
            >

              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#c89b5b]">
                Digital support for undertrial justice
              </p>

              <h1 className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                Making case information
                <span className="block text-[#c89b5b]">
                  easier to access.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-7 text-[#929aa3] sm:text-lg">
                NyayaSetu brings prisoner records, legal assistance,
                court information and support resources together in
                one secure digital platform.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c89b5b] px-5 py-3 text-sm font-semibold text-[#17130d] transition-colors hover:bg-[#d3aa6f]"
                >
                  Get started
                  <FiArrowRight size={16} />
                </Link>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#363b41] bg-[#191c1f] px-5 py-3 text-sm text-[#c4c9cf] transition-colors hover:bg-[#22262b]"
                >
                  Explore the platform
                </a>

              </div>

            </motion.div>

            {/* Intro panel */}

            <motion.div
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.3,
                delay: 0.08,
              }}
              className="self-end"
            >

              <div className="rounded-xl border border-[#2a2e33] bg-[#191c1f] p-6 sm:p-7">

                <div className="mb-6 flex items-center justify-between border-b border-[#2a2e33] pb-5">

                  <div>

                    <p className="text-sm font-medium text-[#ddd8cf]">
                      What the platform brings together
                    </p>

                    <p className="mt-1 text-xs text-[#737b84]">
                      A single place for essential case information.
                    </p>

                  </div>

                  <span className="text-xs text-[#68717b]">
                    01
                  </span>

                </div>

                <div className="space-y-4">

                  {[
                    "Prisoner and case records",
                    "Legal-aid coordination",
                    "Hearing and court information",
                    "Rights and rehabilitation resources",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >

                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#22262b] text-xs text-[#c89b5b]">
                        0{index + 1}
                      </span>

                      <span className="text-sm text-[#aeb5bd]">
                        {item}
                      </span>

                    </div>
                  ))}

                </div>

              </div>

            </motion.div>

          </div>

        </section>

        {/* Services */}

        <section
          id="services"
          className="border-b border-[#2a2e33]"
        >

          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">

            <div className="max-w-2xl">

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c89b5b]">
                Platform services
              </p>

              <h2 className="mt-3 text-3xl sm:text-4xl">
                Designed around the needs of the people using it.
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#7f8790]">
                The platform focuses on practical access to information
                and services rather than adding unnecessary complexity.
              </p>

            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#2a2e33] bg-[#2a2e33] md:grid-cols-2">

              {features.map((feature) => {

                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="bg-[#15181b] p-6 transition-colors hover:bg-[#191c1f] sm:p-7"
                  >

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#343a40] bg-[#1d2125] text-[#c89b5b]">
                      <Icon size={18} />
                    </div>

                    <h3 className="mt-5 font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-6 text-[#7f8790]">
                      {feature.description}
                    </p>

                    <div className="mt-5 flex items-center gap-1 text-xs text-[#c89b5b]">
                      Learn more
                      <FiChevronRight size={14} />
                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* How it works */}

        <section
          id="how-it-works"
          className="border-b border-[#2a2e33]"
        >

          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">

            <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c89b5b]">
                  How it works
                </p>

                <h2 className="mt-3 text-3xl sm:text-4xl">
                  Information moves with the case.
                </h2>

              </div>

              <div className="divide-y divide-[#2a2e33] border-y border-[#2a2e33]">

                {[
                  [
                    "01",
                    "Create or access a case record",
                    "Relevant prisoner and case information is recorded in a structured format.",
                  ],
                  [
                    "02",
                    "Connect the right support",
                    "Legal-aid needs, lawyers, hearings and documents can be coordinated from the platform.",
                  ],
                  [
                    "03",
                    "Keep people informed",
                    "Support persons and authorised users can access appropriate updates and resources.",
                  ],
                ].map(([number, title, description]) => (
                  <div
                    key={number}
                    className="grid gap-4 py-6 sm:grid-cols-[60px_1fr] sm:gap-6"
                  >

                    <span className="text-sm text-[#c89b5b]">
                      {number}
                    </span>

                    <div>

                      <h3 className="font-['Inter'] text-base font-semibold text-[#ddd8cf]">
                        {title}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-6 text-[#7f8790]">
                        {description}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>

        {/* CTA */}

        <section>

          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">

            <div className="rounded-xl border border-[#3a342b] bg-[#191815] p-7 sm:p-10 lg:flex lg:items-center lg:justify-between">

              <div className="max-w-2xl">

                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c89b5b]">
                  NyayaSetu
                </p>

                <h2 className="mt-3 text-3xl sm:text-4xl">
                  Better access starts with better information.
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#89847c]">
                  Use the platform to organise case information,
                  coordinate legal assistance and make important
                  resources easier to access.
                </p>

              </div>

              <Link
                to="/register"
                className="mt-7 inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#c89b5b] px-5 py-3 text-sm font-semibold text-[#17130d] transition-colors hover:bg-[#d3aa6f] lg:mt-0"
              >
                Create an account
                <FiArrowRight size={16} />
              </Link>

            </div>

          </div>

        </section>

      </main>

      {/* Footer */}

      <footer className="border-t border-[#2a2e33]">

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-[#68717b] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">

          <p>
            © {new Date().getFullYear()} NyayaSetu
          </p>

          <p>
            Digital support for undertrial justice
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Landing;