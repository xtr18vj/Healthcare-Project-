import React, {
  useState,
  useRef,
  useLayoutEffect,
  useEffect,
  useCallback,
} from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  UserPlus,
  Users,
  Calendar,
  Menu,
  X,
  Grid,
  PlusSquare,
  List,
  PanelLeft,
  Bell,
  MoonStar,
  SunMedium,
  Sparkles,
} from "lucide-react";
import logoImg from "../../assets/logo.png";

// Clerk hooks
import { useClerk, useAuth, useUser } from "@clerk/clerk-react";
import { navbarStyles as ns } from "../../assets/dummyStyles";

export default function AnimatedNavbar() {
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navInnerRef = useRef(null);
  const indicatorRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Clerk
  const clerk = useClerk();
  const { getToken, isLoaded: authLoaded } = useAuth();
  const { isSignedIn, user, isLoaded: userLoaded } = useUser();

  const navItems = [
    { to: "/h", label: "Dashboard", icon: <Home size={16} /> },
    { to: "/add", label: "Add Doctor", icon: <UserPlus size={16} /> },
    { to: "/list", label: "Doctors", icon: <Users size={16} /> },
    { to: "/appointments", label: "Appointments", icon: <Calendar size={16} /> },
    { to: "/service-dashboard", label: "Services", icon: <Grid size={16} /> },
    { to: "/add-service", label: "Add Service", icon: <PlusSquare size={16} /> },
    { to: "/list-service", label: "Service List", icon: <List size={16} /> },
    { to: "/service-appointments", label: "Service Appointments", icon: <Calendar size={16} /> },
  ];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("medicare-theme");
      const nextDark = saved ? saved === "dark" : false;
      setDarkMode(nextDark);
      document.documentElement.dataset.theme = nextDark ? "dark" : "light";
    } catch (err) {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("medicare-theme", darkMode ? "dark" : "light");
    } catch (err) {
      /* ignore */
    }
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  /* ---------------- Sliding Active Indicator ---------------- */
  const moveIndicator = useCallback(() => {
    const container = navInnerRef.current;
    const ind = indicatorRef.current;
    if (!container || !ind) return;

    const active = container.querySelector(".nav-item.active");
    if (!active) {
      ind.style.opacity = "0";
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    const left = activeRect.left - containerRect.left + container.scrollLeft;
    const width = activeRect.width;

    ind.style.transform = `translateX(${left}px)`;
    ind.style.width = `${width}px`;
    ind.style.opacity = "1";
  }, []);

  useLayoutEffect(() => {
    moveIndicator();
    const t = setTimeout(() => {
      moveIndicator();
    }, 120);
    return () => clearTimeout(t);
  }, [location.pathname, moveIndicator]);

  useEffect(() => {
    const container = navInnerRef.current;
    if (!container) return;

    const onScroll = () => {
      moveIndicator();
    };
    container.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => {
      moveIndicator();
    });
    ro.observe(container);
    if (container.parentElement) ro.observe(container.parentElement);

    window.addEventListener("resize", moveIndicator);

    moveIndicator();

    return () => {
      container.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("resize", moveIndicator);
    };
  }, [moveIndicator]);

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // When user signs in, fetch a token and store it in localStorage
  useEffect(() => {
    let mounted = true;
    const storeToken = async () => {
      if (!authLoaded || !userLoaded) return;
      if (!isSignedIn) {
        // clear token on signed out
        try {
          localStorage.removeItem("clerk_token");
        } catch (e) {
          /* ignore */
        }
        return;
      }
      try {
        if (getToken) {
          const token = await getToken();
          if (!mounted) return;
          if (token) {
            try {
              localStorage.setItem("clerk_token", token);
            } catch (e) {
              console.warn("Failed to write clerk token to localStorage", e);
            }
          }
        }
      } catch (err) {
        console.warn("Could not retrieve Clerk token:", err);
      }
    };

    storeToken();
    return () => {
      mounted = false;
    };
  }, [isSignedIn, authLoaded, userLoaded, getToken]);

  const handleOpenSignIn = () => {
    if (!clerk || !clerk.openSignIn) {
      console.warn("Clerk is not available to open sign-in.");
      return;
    }
    clerk.openSignIn();
    navigate('/h')
  };

  const handleSignOut = async () => {
    if (!clerk || !clerk.signOut) {
      console.warn("Clerk signOut not available.");
      return;
    }
    try {
      await clerk.signOut();
    } catch (err) {
      console.error("Sign out failed:", err);
    } finally {
      try {
        localStorage.removeItem("clerk_token");
      } catch (e) {
        /* ignore */
      }
      // redirect to home after sign out
      navigate("/");
    }
  };

  const toggleTheme = () => {
    setDarkMode((value) => !value);
  };

  return (
    <header className={ns.header}>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 hidden h-screen w-76 transform border-r border-white/10 bg-white/90 backdrop-blur-xl shadow-2xl transition-transform duration-300 lg:block ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-full flex-col gap-6 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoImg} alt="MediCare" className="h-11 w-11 rounded-2xl border border-emerald-100 shadow-sm" />
              <div>
                <div className="text-lg font-bold tracking-tight text-slate-900">MediCare</div>
                <div className="text-xs text-slate-500">Admin Panel</div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-50"
              aria-label="Close sidebar"
            >
              <X size={16} />
            </button>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-50 to-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-700">
              <Sparkles size={16} />
              <span className="text-sm font-semibold">Live overview</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Track patient activity, appointments, and service operations from one calm dashboard.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <div className="text-slate-400">Appointments</div>
                <div className="mt-1 text-base font-bold text-slate-900">Today</div>
              </div>
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <div className="text-slate-400">Alerts</div>
                <div className="mt-1 text-base font-bold text-slate-900">3 Live</div>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
            {navItems.map((item) => (
              <SideNavItem key={item.to} {...item} onClick={() => setSidebarOpen(false)} />
            ))}
          </nav>

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">Notifications</div>
                <div className="text-xs text-slate-500">Realtime updates enabled</div>
              </div>
              <Bell className="text-emerald-500" size={18} />
            </div>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              <div className="rounded-2xl bg-emerald-50 px-3 py-2">2 appointments confirmed</div>
              <div className="rounded-2xl bg-slate-50 px-3 py-2">1 doctor availability changed</div>
            </div>
          </div>
        </div>
      </aside>

      <nav className={ns.navContainer}>
        <div className={ns.flexContainer}>
          {/* LEFT */}
          <div className={ns.logoContainer}>
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="hidden rounded-2xl border border-emerald-100 bg-white p-2.5 text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:inline-flex"
              aria-label="Toggle sidebar"
            >
              <PanelLeft size={18} />
            </button>
            <img
              src={logoImg}
              alt="Medtek"
              className={ns.logoImage}
            />
            <Link to="/">
              <div className={ns.logoLink}>
                MediCare
              </div>
              <div className={ns.logoSubtext}>
                Healthcare Solutions
              </div>
            </Link>
          </div>

          {/* CENTER NAV */}
          <div className={ns.centerNavContainer}>
            <div className={ns.glowEffect}>
              <div className={ns.centerNavInner}>
                <div
                  ref={navInnerRef}
                  tabIndex={0}
                  className={ns.centerNavScrollContainer}
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  {navItems.map((item) => (
                    <CenterNavItem key={item.to} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className={ns.rightContainer}>
            <button
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              aria-label="Toggle theme"
            >
              {darkMode ? <SunMedium size={16} /> : <MoonStar size={16} />}
              <span className="hidden sm:inline">{darkMode ? "Light" : "Dark"}</span>
            </button>

            {/* Auth buttons */}
            {isSignedIn ? (
              <button
                onClick={handleSignOut}
                className={ns.signOutButton + " " + ns.cursorPointer}
              >
                Sign Out
              </button>
            ) : (
              <div className="hidden lg:flex items-center gap-2">
                <button
                  onClick={handleOpenSignIn}
                  className={ns.loginButton + " " + ns.cursorPointer}
                >
                  Login
                </button>
              </div>
            )}

            {/* MOBILE MENU ICON */}
            <button
              className={ns.mobileMenuButton}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* When mobile menu is open, render an overlay that closes the menu when clicked. */}
        {open && (
          <div
            className={ns.mobileOverlay}
            onClick={() => setOpen(false)}
          />
        )}

        {/* MOBILE MENU */}
        {open && (
          <div className={ns.mobileMenuContainer} id="mobile-menu">
            <div className={ns.mobileMenuInner}>
              <MobileItem
                to="/h"
                label="Dashboard"
                icon={<Home size={16} />}
                onClick={() => setOpen(false)}
              />

              <MobileItem
                to="/add"
                label="Add Doctor"
                icon={<UserPlus size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/list"
                label="List Doctors"
                icon={<Users size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/appointments"
                label="Appointments"
                icon={<Calendar size={16} />}
                onClick={() => setOpen(false)}
              />

              <MobileItem
                to="/service-dashboard"
                label="Service Dashboard"
                icon={<Grid size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/add-service"
                label="Add Service"
                icon={<PlusSquare size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/list-service"
                label="List Services"
                icon={<List size={16} />}
                onClick={() => setOpen(false)}
              />
              <MobileItem
                to="/service-appointments"
                label="Service Appointments"
                icon={<Calendar size={16} />}
                onClick={() => setOpen(false)}
              />

              <div className={ns.mobileAuthContainer}>
                {isSignedIn ? (
                  <button
                    onClick={() => {
                      handleSignOut();
                      setOpen(false);
                    }}
                    className={ns.mobileSignOutButton}
                  >
                    Sign Out
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        handleOpenSignIn();
                        setOpen(false);
                      }}
                      className={ns.mobileLoginButton + " " + ns.cursorPointer}
                    >
                      Login 
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ---------- Helper Components ---------- */

function CenterNavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `nav-item ${
          isActive ? "active" : ""
        } ${ns.centerNavItemBase} ${
          isActive
            ? ns.centerNavItemActive
            : ns.centerNavItemInactive
        }`
      }
    >
      <span>{icon}</span>
      <span className="font-medium">{label}</span>
    </NavLink>
  );
}

function MobileItem({ to, icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `${ns.mobileItemBase} ${
          isActive ? ns.mobileItemActive : ns.mobileItemInactive
        }`
      }
    >
      {icon}
      <span className="font-medium text-sm">{label}</span>
    </NavLink>
  );
}

function SideNavItem({ to, icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-linear-to-r from-emerald-50 to-teal-50 text-emerald-700 shadow-sm"
            : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
        }`
      }
    >
      <span className="text-emerald-500">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}