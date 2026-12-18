import { createBrowserRouter, Navigate } from "react-router";
import { Splash } from "./components/Splash";
import { Welcome } from "./components/Welcome";
import { Root } from "./components/Root";
import { Login } from "./components/auth/Login";
import { Signup } from "./components/auth/Signup";
import { Home } from "./components/screens/Home";
import { Devices } from "./components/screens/Devices";
import { DeviceDetail } from "./components/screens/DeviceDetail";
import { AddDevice } from "./components/screens/AddDevice";
import { Activity } from "./components/screens/Activity";
import { Settings } from "./components/screens/Settings";
import { Profile } from "./components/screens/Profile";
import { About } from "./components/screens/About";
import { Features } from "./components/screens/Features";
import { Contact } from "./components/screens/Contact";
import { ProtectedRoute } from "./ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/splash" replace />,
  },
  {
    path: "/splash",
    Component: Splash,
  },
  {
    path: "/welcome",
    Component: Welcome,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <Root />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: Home },
      { path: "devices", Component: Devices },
      { path: "devices/:id", Component: DeviceDetail },
      { path: "add-device", Component: AddDevice },
      { path: "activity", Component: Activity },
      { path: "settings", Component: Settings },
      { path: "profile", Component: Profile },
      { path: "about", Component: About },
      { path: "features", Component: Features },
      { path: "contact", Component: Contact },
    ],
  },
]);