// src/routes.tsx

import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import { lazy } from "react";

const EmployeePage = lazy(() => import("@/pages/employee"));
const DivisionPage = lazy(() => import("@/pages/divisions"));
const LoginPage = lazy(() => import("@/pages/auth/login"));
const CreateEmployeePage = lazy(() => import("@/pages/employee/create"));
const EmployeeDetailPage = lazy(() => import("@/pages/employee/[id]"));
const EmployeeUpdatePage = lazy(() => import("@/pages/employee/[id]/update"));

const NotFoundPage = lazy(() => import("@/pages/not-found"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/employees" replace />,
      },
      {
        path: "employees",
        element: <EmployeePage />,
      },
      {
        path: "/employees/create",
        element: <CreateEmployeePage />,
      },
      {
        path: "/employees/:id",
        element: <EmployeeDetailPage />,
      },
      {
        path: "/employees/:id/update",
        element: <EmployeeUpdatePage />,
      },
      {
        path: "divisions",
        element: <DivisionPage />,
      },
      {
        path: "/auth/login",
        element: <LoginPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
