import {
  Route,
  Routes,
} from "react-router-dom";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Landing from "../pages/Landing/Landing";
import Dashboard from "../pages/Dashboard/Dashboard";

import Prisoners from "../pages/Prisoners/Prisoners";
import AddPrisoner from "../pages/Prisoners/AddPrisoner";
import EditPrisoner from "../pages/Prisoners/EditPrisoner";
import ViewPrisoner from "../pages/Prisoners/ViewPrisoner";
import Cases from "../pages/cases/Cases";
import Hearings from "../pages/Hearings/Hearings";
import LegalAid from "../pages/LegalAid/LegalAid";
import CreateLegalAidRequest from "../pages/LegalAid/CreateLegalAidRequest";
import LegalAidRequestDetails from "../pages/LegalAid/LegalAidRequestDetails";

import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public */}
      <Route
        path="/"
        element={<Landing />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Protected */}

      <Route element={<ProtectedRoute />}>

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/prisoners"
          element={<Prisoners />}
        />

        <Route
          path="/prisoners/add"
          element={<AddPrisoner />}
        />

        <Route
          path="/prisoners/edit/:id"
          element={<EditPrisoner />}
        />

        <Route
          path="/prisoners/:id"
          element={<ViewPrisoner />}
        />

        <Route
        path="/cases"
        element={<Cases />}
      />

      <Route
        path="/hearings"
        element={<Hearings />}
      />
      
      <Route
        path="/legal-aid"
        element={<LegalAid />}
      />

      <Route
        path="/legal-aid/new"
        element={
          <CreateLegalAidRequest />
        }
      />

      <Route
        path="/legal-aid/:id"
        element={
          <LegalAidRequestDetails />
        }
      />

      </Route>

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
};

export default AppRoutes;