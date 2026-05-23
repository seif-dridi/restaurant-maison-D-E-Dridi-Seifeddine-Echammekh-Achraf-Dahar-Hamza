import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/frontend/Home";
import About from "./components/frontend/About";
import "./assets/css/style.css";
import Services from "./components/frontend/services";
import Login from "/src/components/backend/client/login";
import AdminLogin from "./components/backend/admin/AdminLogin";
import Register from "./components/backend/client/register";
import Preloader from "/src/components/common/preloader";
import Menu from "./components/frontend/menu";
import Booking from "./components/frontend/booking";
import Team from "./components/frontend/team";
import Testimonial from "./components/frontend/Testimonial";
import Contact from "./components/frontend/Contact";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DashboardAdmin from "./components/backend/admin/DashboardAdmin";
import Profile from "./components/backend/client/profile";
import ReservationClient from "./components/backend/client/reservationclient";
import Changepassword from "./components/backend/client/Changepassword";
import RequireAuth from "./components/common/requireAuthAdmin";
import RequireAuthUser from "./components/common/requireAuthUser";
import Messages from "./components/backend/client/Messages";
import { default as ShowMenu } from "./components/backend/admin/menu/show";
import { default as CreateMenu } from "./components/backend/admin/menu/Create";
import { default as EditMenu } from "./components/backend/admin/menu/Edit";
import { default as ShowReservations } from "./components/backend/admin/reservations/ShowReservations";
import { default as ShowMessages } from "./components/backend/admin/messages/ShowMessages";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          /*login user*/
          <Route path="/login" element={<Login />} />
          /*login admin*/
          <Route path="/admin/login" element={<AdminLogin />} />
          /*register nv user*/
          <Route path="/register" element={<Register />} />
          /*path vers home*/
          <Route path="/" element={<Home />} />
          /*path vers about*/
          <Route path="/about" element={<About />} />
          /*path vers les services*/
          <Route path="/services" element={<Services />} />
          /*path vers menu complet*/
          <Route path="/menu" element={<Menu />} />
          /*path vers reservation*/
          <Route path="/booking" element={<Booking />} />
          /*path vers chefs*/
          <Route path="/team" element={<Team />} />
          /*path vers testimonial*/
          <Route path="/testimonial" element={<Testimonial />} />
          /*path vers contact*/
          <Route path="/contact" element={<Contact />} />
          /*route protege vers dashboard admin*/
          <Route
            path="/admin/dashboard"
            element={
              <RequireAuth>
                <DashboardAdmin />
              </RequireAuth>
            }
          />
          /*route protege vers afficher menu pour admin*/
          <Route
            path="/admin/menu"
            element={
              <RequireAuth>
                <ShowMenu />
              </RequireAuth>
            }
          />
          /*route protege vers creer menu pour admin*/
          <Route
            path="/admin/menu/create"
            element={
              <RequireAuth>
                <CreateMenu />
              </RequireAuth>
            }
          />
          /*route protege vers modifier menu pour admin*/
          <Route
            path="/admin/menu/edit/:id"
            element={
              <RequireAuth>
                <EditMenu />
              </RequireAuth>
            }
          />
          /*route protege vers afficher reservations pour admin*/
          <Route
            path="/admin/reservations"
            element={
              <RequireAuth>
                <ShowReservations />
              </RequireAuth>
            }
          />
          /*route protege vers afficher messages pour admin*/
          <Route
            path="/admin/messages"
            element={
              <RequireAuth>
                <ShowMessages />
              </RequireAuth>
            }
          />
          /*route protege vers profile pour client*/
          <Route
            path="/client/profile"
            element={
              <RequireAuthUser>
                <Profile />
              </RequireAuthUser>
            }
          />
          /*route protege vers voir les messages pour client*/
          <Route
            path="/client/messages"
            element={
              <RequireAuthUser>
                <Messages />
              </RequireAuthUser>
            }
          />
          /*route protege vers voir les reservations pour client*/
          <Route
            path="/client/reservationclient"
            element={
              <RequireAuthUser>
                <ReservationClient />
              </RequireAuthUser>
            }
          />
          /*route protege vers page pour changer mdp pour client*/
          <Route
            path="/client/changepassword"
            element={
              <RequireAuthUser>
                <Changepassword />
              </RequireAuthUser>
            }
          />
        </Routes>
        //gérer la navigation entre les pages
      </BrowserRouter>
      //afficher les notifications
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </>
  );
}

export default App;
