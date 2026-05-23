import React, { useContext } from "react";
import { AuthContext } from "../backend/context/Auth";
import { Navigate } from "react-router-dom";

const RequireAuthUser = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default RequireAuthUser;
