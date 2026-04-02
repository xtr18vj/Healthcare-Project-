"use client";

import React from "react";
import AnimatedNavbar from "../Navbar/Navbar";
import logoImg from "../../assets/logo.png";
import { Activity, ArrowUpRight, HeartPulse, Sparkles, Users, CalendarClock, BellRing } from "lucide-react";
import { heroStyles } from "../../assets/dummyStyles";

export default function Hero({ role = "admin", userName = "Doctor" }) {
  const isDoctor = role === "doctor";
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  const quickStats = [
    { label: "Total Patients", value: "1,248", delta: "+8.4%" },
    { label: "Appointments Today", value: "42", delta: "+12" },
    { label: "Active Doctors", value: "18", delta: "+3" },
    { label: "Revenue", value: "₹ 86K", delta: "+14%" },
  ];

  const notifications = [
    "2 appointments confirmed in the last 5 minutes",
    "1 doctor updated availability",
    "New patient registration received",
  ];

  return (
    <div className={heroStyles.container}>
      {/* Navbar */}
      <AnimatedNavbar />

      {/* Centered Hero */}
      <main className={heroStyles.mainContainer}>
        <section className={`${heroStyles.section} relative`}> 
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-8 top-10 h-44 w-44 rounded-full bg-emerald-200/30 blur-3xl" />
            <div className="absolute right-12 top-20 h-64 w-64 rounded-full bg-cyan-200/25 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-teal-300/20 blur-3xl" />
          </div>

          <div className="overflow-hidden rounded-4xl border border-emerald-100/70 bg-white/75 shadow-[0_30px_80px_rgba(15,118,110,0.12)] backdrop-blur-xl">
            <div className="grid gap-8 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
              <div className="relative">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
                  <Sparkles size={16} className="animate-bounce-subtle" />
                  {greeting}, Admin
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 shadow-lg md:h-20 md:w-20">
                    <img src={logoImg} alt="MediCare" className="h-12 w-12 object-contain md:h-14 md:w-14" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">MediCare Admin Panel</p>
                    <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
                      {isDoctor ? `Dr. ${userName}` : "Run your hospital ops from one clean dashboard."}
                    </h1>
                  </div>
                </div>

                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
                  {isDoctor
                    ? "Review patient records, appointments, and service activity with a calm, fast interface designed for clinical workflows."
                    : "Manage doctors, appointments, services, notifications, and analytics in a modern workspace built for speed and clarity."}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-emerald-600 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl">
                    Open Dashboard
                    <ArrowUpRight size={16} />
                  </button>
                  <button className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-300 ease-in-out hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50 hover:shadow-md">
                    <Activity size={16} />
                    Live Analytics
                  </button>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {quickStats.map((item, index) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-white/80 bg-white/85 p-4 shadow-[0_12px_30px_rgba(15,118,110,0.08)] transition duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,118,110,0.14)]"
                      style={{ animationDelay: `${index * 80}ms` }}
                    >
                      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item.label}</div>
                      <div className="mt-2 text-2xl font-black text-slate-900">{item.value}</div>
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        <HeartPulse size={14} />
                        {item.delta}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-500 p-5 text-white shadow-[0_20px_50px_rgba(20,184,166,0.28)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Today</p>
                      <h2 className="mt-2 text-2xl font-black">Operational pulse</h2>
                    </div>
                    <div className="rounded-full bg-white/15 p-3 backdrop-blur-sm">
                      <HeartPulse className="animate-bounce-subtle" size={22} />
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 rounded-2xl bg-white/12 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between text-sm">
                      <span>Appointments completed</span>
                      <span className="font-semibold">86%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full w-[86%] rounded-full bg-white shadow-[0_0_22px_rgba(255,255,255,0.55)]" />
                    </div>
                    <div className="flex items-center justify-between text-sm text-white/90">
                      <span>Notifications</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold"><BellRing size={13} /> 3 live</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_44px_rgba(15,118,110,0.08)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Realtime widgets</p>
                      <h3 className="mt-1 text-lg font-bold text-slate-900">Activity feed</h3>
                    </div>
                    <CalendarClock className="text-emerald-500" size={18} />
                  </div>

                  <div className="mt-4 space-y-3">
                    {notifications.map((item) => (
                      <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_6px_rgba(20,184,166,0.12)]" />
                        <p className="text-sm leading-6 text-slate-600">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}