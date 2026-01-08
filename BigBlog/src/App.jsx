import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import "./App.css";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";

// ✅ fixed imports: import Header/Footer directly from their files
import Header from "./components/Header";
import Footer from "./components/Footer";



import { Outlet } from "react-router-dom";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }));
        } else {
          dispatch(logout());
        }
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  return !loading ? (
    <div className="min-h-screen w-screen flex flex-col bg-gray-400">
  <Header />

  <Footer />

  <main className="w-full">
    <Outlet />
  </main>
</div>




  ) : null;
}

export default App;
