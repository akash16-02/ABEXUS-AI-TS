import { useState } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

import ExportReport from "../components/dashboard/ExportReport";

import KPICards from "../components/dashboard/KPICards";
import AnalyticsCharts from "../components/dashboard/AnalyticsCharts";
import AIInsights from "../components/dashboard/AIInsights";
import RecentActivity from "../components/dashboard/RecentActivity";
import AIChat from "../components/dashboard/AIChat";


export default function DashboardLayout() {

  const [open, setOpen] = useState(false);


  return (
    <div className="min-h-screen bg-[#050816]">


      {/* Sidebar */}
      <Sidebar
        open={open}
        setOpen={setOpen}
      />



      {/* Topbar */}
      <Topbar
        setOpen={setOpen}
      />



      {/* Main Content */}

      <main
        className="
          min-h-screen
          p-6
          pt-24
          text-white
          md:ml-64
        "
      >


        <div
          className="
            mb-8
            flex
            flex-col
            justify-between
            gap-4
            md:flex-row
            md:items-center
          "
        >

          <h1 className="text-3xl font-bold">
            Dashboard Overview 🚀
          </h1>


          {/* PDF Export */}

          <ExportReport />


        </div>



        {/* KPI Cards */}

        <KPICards />



        {/* Analytics Charts */}

        <AnalyticsCharts />



        {/* AI Insights */}

        <AIInsights />



        {/* Recent Activity */}

        <RecentActivity />


      </main>



      {/* Floating AI Assistant */}

      <AIChat />


    </div>
  );
}