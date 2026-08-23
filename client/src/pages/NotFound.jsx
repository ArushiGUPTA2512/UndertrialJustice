import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#070912] px-5 text-white">

      <div className="text-center">

        <p className="text-sm text-violet-400">
          ERROR 404
        </p>

        <h1 className="mt-3 text-6xl font-bold">
          Lost in the system.
        </h1>

        <p className="mt-4 text-slate-500">
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/dashboard"
          className="mt-8 inline-block rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold"
        >
          Return to dashboard
        </Link>

      </div>

    </div>
  );
};

export default NotFound;