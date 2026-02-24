import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import { useSelector } from "react-redux";

import DashboardLayout from "./layouts/dashboard";

import DashboardApp from "./pages/DashboardApp";
import UserRedux from "../../containers/System/Admin/UserRedux";
import CreateUser from "../../containers/System/Admin/User/resources/CreateUser";
import EditUser from "../../containers/System/Admin/User/resources/EditUser";

import Drug from "../../containers/System/Admin/Drug/Drug";
import EditDrug from "../../containers/System/Admin/Drug/resources/EditDrug";
import CreateDrug from "../../containers/System/Admin/Drug/resources/CreateDrug";

import ManageDoctor from "../../containers/System/Admin/ManageDoctor";
import EditDoctor from "../../containers/System/Admin/Doctor/resources/EditDoctor";

import ManageSchedule from "../../containers/System/Doctor/ManageSchedule";
import ManageScheduleOneDoctor from "../../containers/System/Doctor/ManageScheduleOneDoctor";

import ManageClinic from "../../containers/System/Clinic/ManageClinic";
import CreateClinic from "../../containers/System/Clinic/resources/CreateClinic";
import EditClinic from "../../containers/System/Clinic/resources/EditClinic";

import ManageSpecialty from "../../containers/System/Specialty/ManageSpecialty";
import CreateSpecialty from "../../containers/System/Specialty/resources/CreateSpecialty";
import EditSpecialty from "../../containers/System/Specialty/resources/EditSpecialty";

import ManagePatient from "../../containers/System/Doctor/ManagePatient";
import CreateRemedy from "../../containers/System/Doctor/CreateRemedy";

import RestoreUser from "../../containers/System/Admin/RestoreUser/RestoreUser";

export default function Router() {
  const { userInfo } = useSelector((state) => ({
    userInfo: state.user.userInfo,
  }));

  return (
    <DashboardLayout>
      <Switch>
        {/* ADMIN */}
        <Route path="/admin-dashboard/app" component={DashboardApp} />
        <Route path="/admin-dashboard/user" exact component={UserRedux} />
        <Route path="/admin-dashboard/user/create" component={CreateUser} />
        <Route path="/admin-dashboard/user/edit/:userId" component={EditUser} />

        <Route path="/admin-dashboard/restore-user" component={RestoreUser} />

        <Route
          path="/admin-dashboard/manage-doctor"
          exact
          component={ManageDoctor}
        />
        <Route
          path="/admin-dashboard/manage-doctor/edit/:doctorId"
          component={EditDoctor}
        />

        <Route
          path="/admin-dashboard/manage-schedule"
          component={ManageSchedule}
        />

        <Route
          path="/admin-dashboard/manage-clinic"
          exact
          component={ManageClinic}
        />
        <Route
          path="/admin-dashboard/manage-clinic/create"
          component={CreateClinic}
        />
        <Route
          path="/admin-dashboard/manage-clinic/edit/:clinicId"
          component={EditClinic}
        />

        <Route
          path="/admin-dashboard/manage-specialty"
          exact
          component={ManageSpecialty}
        />
        <Route
          path="/admin-dashboard/manage-specialty/create"
          component={CreateSpecialty}
        />
        <Route
          path="/admin-dashboard/manage-specialty/edit/:specialtyId"
          component={EditSpecialty}
        />

        <Route path="/admin-dashboard/manage-drug" exact component={Drug} />
        <Route
          path="/admin-dashboard/manage-drug/create"
          component={CreateDrug}
        />
        <Route
          path="/admin-dashboard/manage-drug/edit/:drugId"
          component={EditDrug}
        />

        {/* DOCTOR */}
        <Route
          path="/admin-dashboard/doctor/manage-patient"
          exact
          component={ManagePatient}
        />
        <Route
          path="/admin-dashboard/doctor/manage-patient/:bookingId"
          component={CreateRemedy}
        />
        <Route
          path="/admin-dashboard/doctor/manage-schedule-doctor"
          component={ManageScheduleOneDoctor}
        />

        {/* DEFAULT REDIRECT */}
        <Redirect
          from="/admin-dashboard"
          to={
            userInfo?.roleId === "R1"
              ? "/admin-dashboard/app"
              : "/admin-dashboard/doctor/manage-patient"
          }
        />
      </Switch>
    </DashboardLayout>
  );
}
