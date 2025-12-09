import React from "react";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import NavBar from "../components/NavBar";
import LeftNavbar from "../components/Layout_components/LeftNavbar";
import RightNavebar from "../components/Layout_components/RightNavebar";
import { Outlet } from "react-router-dom";

export default function HomeLayout() {
  return (
    <div className="font-poppins">
      <header>
        <Header />
        <section className="w-11/12 mx-auto ">
          <LatestNews />
        </section>
      </header>
      <nav className="w-11/12 mx-auto py-2">
        <NavBar />
      </nav>
      <main className="w-11/12 mx-auto pt-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        <aside className="lg:col-span-3 order-2 lg:order-1">
          <LeftNavbar />
        </aside>
        <section className="lg:col-span-6 order-1 lg:order-2">
          <Outlet />
        </section>
        <aside className="lg:col-span-3 order-3">
          <RightNavebar />
        </aside>
      </main>
    </div>
  );
}
