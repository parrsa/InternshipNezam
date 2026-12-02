// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Building2 } from "lucide-react";

// import { useAuthContext } from "@/core/provider/Auth";
// import { ADMIN_MENU } from "@/lib/organizationmenu";


// const isActivePath = (
//     pathname: string,
//     href: string
// ) => {
//     if (href === "/admin") {
//         return pathname === "/admin";
//     }

//     return (
//         pathname === href ||
//         pathname.startsWith(`${href}/`)
//     );
// };

// export default function SuperVisor() {
//     const pathname = usePathname();
//     const { user } = useAuthContext();

//     return (
//         <aside
//             dir="rtl"
//             className="w-72 shrink-0 h-full bg-[#f4f6ffe9]  flex flex-col border-l  border-neutral-300 overflow-hidden"
//         >
//             <div className=" p-3   h-16  border-b border-neutral-300">
//                 <div className="flex w-full  gap-2 ">
//                     <div className="w-9 h-9  text-sm font-bold rounded-lg bg-[#1b4faf1d] text-input-900 flex items-center justify-center">
//                         ن م
//                     </div>
//                     <div >
//                         <p className="text-xs font-bold text-neutral-800">
//                             سامانه کارآموزی

//                         </p>
//                         <p className="text-2xs text-neutral-400">
//                             سازمان نظام مهندسی تهران
//                         </p>
//                     </div>
//                 </div>

//             </div>

//             <div className=" p-3 border-b border-neutral-300">
//                 <div className="mt-2 rounded-lg bg-[#6a93df1d] px-3 py-1.5 mb-2">
//                     <p className="text-xs font-semibold text-neutral-700 truncate">
//                         {user?.fullName || "کارآموز"}
//                     </p>
//                     <p className="text-2xs text-neutral-400">
//                         کارآموز

//                     </p>
//                 </div>
//             </div>

//             <nav className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-1">
//                 {ADMIN_MENU.map((item) => {
//                     const active = isActivePath(pathname, item.href);
//                     const Icon = item.icon;

//                     return (
//                         <Link
//                             key={item.href}
//                             href={item.href}
//                             className={`flex items-center justify-between gap-2 rounded-xl px-2 py-2.5  font-medium text-s transition-colors ${active
//                                 ? "bg-blue-800 py-2.5 text-white text-s"
//                                 : "text-neutral-900  hover:bg-input-100"
//                                 }`}
//                         >
//                             <span className="flex items-center gap-2.5">
//                                 <Icon size={18} />
//                                 {item.label}
//                             </span>

//                             {!!item.badge && (
//                                 <span
//                                     className={`text-2xs w-5 h-5 rounded-full flex items-center justify-center ${active
//                                         ? "bg-white/20 text-white"
//                                         : "bg-orange-100 text-orange-600"
//                                         }`}
//                                 >
//                                     {item.badge}
//                                 </span>
//                             )}
//                             {/* {!!item.tag && (
//                                 <span
//                                     className={`text-3xs w-9 h-5 rounded-full flex items-center justify-center ${active
//                                         ? "bg-white/20 text-white"
//                                         : "bg-input-100 border-indigo-200 border text-input-800"
//                                         }`}
//                                 >
//                                     {item.tag}
//                                 </span>
//                             )} */}
//                         </Link>
//                     );
//                 })}
//             </nav>
//         </aside>
//     );
// }


// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Building2 } from "lucide-react";

// import { useAuthContext } from "@/core/provider/Auth";
// import { ADMIN_MENU } from "@/lib/organizationmenu";


// const matchesPath = (
//     pathname: string,
//     href: string
// ) => {
//     if (href === "/admin") {
//         return pathname === "/admin";
//     }

//     return (
//         pathname === href ||
//         pathname.startsWith(`${href}/`)
//     );
// };

// export default function SuperVisor() {
//     const pathname = usePathname();
//     const { user } = useAuthContext();

//     // فقط طولانی‌ترین href منطبق با مسیر فعلی active می‌شود
//     const activeHref = ADMIN_MENU
//         .filter((item) => matchesPath(pathname, item.href))
//         .sort((a, b) => b.href.length - a.href.length)[0]?.href;

//     return (
//         <aside
//             dir="rtl"
//             className="w-72 shrink-0 h-full bg-[#f4f6ffe9]  flex flex-col border-l  border-neutral-300 overflow-hidden"
//         >
//             <div className=" p-3   h-16  border-b border-neutral-300">
//                 <div className="flex w-full  gap-2 ">
//                     <div className="w-9 h-9  text-sm font-bold rounded-lg bg-[#1b4faf1d] text-input-900 flex items-center justify-center">
//                         ن م
//                     </div>
//                     <div >
//                         <p className="text-xs font-bold text-neutral-800">
//                             سامانه کارآموزی

//                         </p>
//                         <p className="text-2xs text-neutral-400">
//                             سازمان نظام مهندسی تهران
//                         </p>
//                     </div>
//                 </div>

//             </div>

//             <div className=" p-3 border-b border-neutral-300">
//                 <div className="mt-2 rounded-lg bg-[#6a93df1d] px-3 py-1.5 mb-2">
//                     <p className="text-xs  font-semibold text-neutral-700 truncate">
//                         {user?.fullName || "کارآموز"}
//                     </p>
//                     <p className="text-2xs text-neutral-400">
//                         کارآموز

//                     </p>
//                 </div>
//             </div>

//             <nav className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-1">
//                 {ADMIN_MENU.map((item) => {
//                     const active = item.href === activeHref;
//                     const Icon = item.icon;

//                     return (
//                         <Link
//                             key={item.href}
//                             href={item.href}
//                             className={`flex items-center justify-between gap-2 rounded-xl px-2 py-2.5  font-medium text-s transition-colors ${active
//                                 ? "bg-blue-800 py-2.5 text-white text-s"
//                                 : "text-neutral-900  hover:bg-input-100"
//                                 }`}
//                         >
//                             <span className="flex items-center gap-2.5">
//                                 <Icon size={18} />
//                                 {item.label}
//                             </span>

//                             {!!item.badge && (
//                                 <span
//                                     className={`text-2xs w-5 h-5 rounded-full flex items-center justify-center ${active
//                                         ? "bg-white/20 text-white"
//                                         : "bg-orange-100 text-orange-600"
//                                         }`}
//                                 >
//                                     {item.badge}
//                                 </span>
//                             )}
//                             {/* {!!item.tag && (
//                                 <span
//                                     className={`text-3xs w-9 h-5 rounded-full flex items-center justify-center ${active
//                                         ? "bg-white/20 text-white"
//                                         : "bg-input-100 border-indigo-200 border text-input-800"
//                                         }`}
//                                 >
//                                     {item.tag}
//                                 </span>
//                             )} */}
//                         </Link>
//                     );
//                 })}
//             </nav>
//         </aside>
//     );
// }

// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Building2, ChevronLeft } from "lucide-react";
// import { useMemo, useState } from "react";

// import { useAuthContext } from "@/core/provider/Auth";
// import { ADMIN_MENU } from "@/lib/organizationmenu";

// /* ----------------------------------------------------------------
//    تشخیص آیتم فعال (longest match)
// ---------------------------------------------------------------- */
// const matchesPath = (pathname: string, href: string) => {
//   if (href === "/admin") return pathname === "/admin";
//   return pathname === href || pathname.startsWith(`${href}/`);
// };

// export default function SuperVisor() {
//   const pathname = usePathname();
//   const { user } = useAuthContext();
//   const [collapsed, setCollapsed] = useState(false);

//   /* ----------------------------------------------------------------
//      آیتم فعال: طولانی‌ترین href منطبق
//   ---------------------------------------------------------------- */
//   const activeHref = useMemo(() => {
//     return ADMIN_MENU.filter((item) => matchesPath(pathname, item.href)).sort(
//       (a, b) => b.href.length - a.href.length
//     )[0]?.href;
//   }, [pathname]);

//   /* ----------------------------------------------------------------
//      نام نمایشی (fallback بر اساس نقش)
//   ---------------------------------------------------------------- */
//   const displayName = user?.fullName?.trim() || "کاربر";
//   // const roleLabel =
//   //   user?.role === "supervisor"
//   //     ? "سرپرست"
//   //     : user?.role === "organization"
//   //     ? "سازمان"
//   //     : "کارآموز";

//   return (
//     <aside
//       dir="rtl"
//       className={[
//         "shrink-0 h-full flex flex-col overflow-hidden",
//         "bg-[#f4f6ffe9] border-l border-neutral-300",
//         "transition-[width] duration-300 ease-in-out",
//         collapsed ? "w-[76px]" : "w-72",
//       ].join(" ")}
//     >
//       {/* ================= Header ================= */}
//       <div className="h-16 px-3 border-b border-neutral-300 flex items-center">
//         <div className="flex items-center gap-2 w-full">
//           <div className="w-9 h-9 shrink-0 rounded-lg bg-[#1b4faf1d] text-input-900 text-sm font-bold flex items-center justify-center">
//             <Building2 size={18} />
//           </div>

//           {!collapsed && (
//             <div className="min-w-0">
//               <p className="text-xs font-bold text-neutral-800 truncate">
//                 سامانه کارآموزی
//               </p>
//               <p className="text-2xs text-neutral-400 truncate">
//                 سازمان نظام مهندسی تهران
//               </p>
//             </div>
//           )}

//           <button
//             type="button"
//             onClick={() => setCollapsed((v) => !v)}
//             aria-label={collapsed ? "باز کردن منو" : "بستن منو"}
//             className="mr-auto w-7 h-7 shrink-0 rounded-md text-neutral-500 hover:bg-input-100 flex items-center justify-center transition"
//           >
//             <ChevronLeft
//               size={16}
//               className={`transition-transform duration-300 ${
//                 collapsed ? "rotate-180" : ""
//               }`}
//             />
//           </button>
//         </div>
//       </div>

//       {/* ================= User card ================= */}
//       <div className="p-3 border-b border-neutral-300">
//         {collapsed ? (
//           <div className="w-10 h-10 mx-auto rounded-lg bg-[#6a93df1d] text-input-900 flex items-center justify-center text-xs font-bold">
//             {displayName.slice(0, 2)}
//           </div>
//         ) : (
//           <div className="rounded-lg bg-[#6a93df1d] px-3 py-2 flex items-center gap-2">
//             <div className="w-9 h-9 shrink-0 rounded-full bg-white text-input-900 flex items-center justify-center text-xs font-bold">
//               {displayName.slice(0, 2)}
//             </div>
//             <div className="min-w-0">
//               <p className="text-xs font-semibold text-neutral-700 truncate">
//                 {displayName}
//               </p>
//               {/* <p className="text-2xs text-neutral-400 truncate">{roleLabel}</p> */}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* ================= Nav ================= */}
//       <nav className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-1">
//         {ADMIN_MENU.map((item) => {
//           const active = item.href === activeHref;
//           const Icon = item.icon;

//           return (
//             <Link
//               key={item.href}
//               href={item.href}
//               title={collapsed ? item.label : undefined}
//               className={[
//                 "group flex items-center rounded-xl px-2 py-2.5 text-[13px] font-medium",
//                 "transition-colors duration-200",
//                 active
//                   ? "bg-blue-800 text-white shadow-sm"
//                   : "text-neutral-900 hover:bg-input-100",
//                 collapsed ? "justify-center" : "justify-between gap-2",
//               ].join(" ")}
//             >
//               <span
//                 className={[
//                   "flex items-center gap-2.5 min-w-0",
//                   collapsed ? "justify-center" : "",
//                 ].join(" ")}
//               >
//                 <Icon size={18} className="shrink-0" />
//                 {!collapsed && <span className="truncate">{item.label}</span>}
//               </span>

//               {/* {!collapsed && !!item.badge && (
//                 <span
//                   className={[
//                     "text-2xs w-5 h-5 shrink-0 rounded-full flex items-center justify-center",
//                     active
//                       ? "bg-white/20 text-white"
//                       : "bg-orange-100 text-orange-600",
//                   ].join(" ")}
//                 >
//                   {item.badge}
//                 </span>
//               )} */}

//               {/* نشانگر badge در حالت collapsed */}
//               {collapsed && !!item.badge && (
//                 <span className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-orange-500" />
//               )}
//             </Link>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ChevronLeft,
  X,
  LogOut,
  LayoutGrid,
} from "lucide-react";

import { useAuthContext } from "@/core/provider/Auth";
import { ADMIN_MENU } from "@/lib/organizationmenu";

/* ----------------------------------------------------------------
   تشخیص آیتم فعال (longest match)
---------------------------------------------------------------- */
const matchesPath = (pathname: string, href: string) => {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
};

export default function SuperVisor() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, Logout } = useAuthContext();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* ----------------------------------------------------------------
     آیتم فعال
  ---------------------------------------------------------------- */
  const activeHref = useMemo(() => {
    return ADMIN_MENU.filter((item) => matchesPath(pathname, item.href)).sort(
      (a, b) => b.href.length - a.href.length
    )[0]?.href;
  }, [pathname]);

  const displayName = user?.fullName?.trim() || "کاربر";
  const initial = displayName.trim().charAt(0);

  /* ----------------------------------------------------------------
     ناوبری بدون <Link>
  ---------------------------------------------------------------- */
  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    if (pathname === href) return;
    router.push(href);
  };

  /* ----------------------------------------------------------------
     تغییر پنل — بدون logout
  ---------------------------------------------------------------- */
  const handleChangePanel = () => {
    setMobileOpen(false);
    router.push("/");
  };

  /* ----------------------------------------------------------------
     خروج واقعی
  ---------------------------------------------------------------- */
  const handleLogout = () => {
    setMobileOpen(false);
    Logout();
  };

  /* ----------------------------------------------------------------
     Sidebar Content
  ---------------------------------------------------------------- */
  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => {
    const isCollapsed = collapsed && !isMobile;

    return (
      <div
        className={[
          "h-full flex flex-col overflow-hidden",
          "bg-white border-l border-neutral-200",
          "transition-[width] duration-300 ease-in-out",
          isCollapsed ? "w-[76px]" : "w-72",
        ].join(" ")}
      >
        {/* ================= Header ================= */}
        <div className="h-16 px-3 border-b border-neutral-200 flex items-center shrink-0">
          <div className="flex items-center gap-2 w-full">
            <div className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-bold flex items-center justify-center shadow-sm">
              <Building2 size={18} />
            </div>

            {!isCollapsed && (
              <div className="min-w-0">
                <p className="text-xs font-bold text-neutral-800 truncate">
                  سامانه کارآموزی
                </p>
                <p className="text-[10px] text-neutral-400 truncate">
                  پنل سرپرست
                </p>
              </div>
            )}

            {!isMobile && (
              <button
                type="button"
                onClick={() => setCollapsed((v) => !v)}
                aria-label={isCollapsed ? "باز کردن منو" : "بستن منو"}
                className="mr-auto w-7 h-7 shrink-0 rounded-md text-neutral-500 hover:bg-neutral-100 flex items-center justify-center transition"
              >
                <ChevronLeft
                  size={16}
                  className={`transition-transform duration-300 ${
                    isCollapsed ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}

            {isMobile && (
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mr-auto w-8 h-8 shrink-0 rounded-full bg-neutral-100 flex items-center justify-center"
                aria-label="بستن"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* ================= User card ================= */}
        <div className="p-3 border-b border-neutral-200 shrink-0">
          {isCollapsed ? (
            <div className="w-10 h-10 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
              {initial}
            </div>
          ) : (
            <div className="rounded-xl bg-neutral-50 border border-neutral-200 px-3 py-2 flex items-center gap-2">
              <div className="w-9 h-9 shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                {initial}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-neutral-700 truncate">
                  {displayName}
                </p>
                <p className="text-[10px] text-neutral-400 truncate">
                  سرپرست
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ================= Nav ================= */}
        <nav className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-1">
          {ADMIN_MENU.map((item) => {
            const active = item.href === activeHref;
            const Icon = item.icon;

            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavigate(item.href)}
                title={isCollapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={[
                  "group flex items-center rounded-xl px-2 py-2.5 text-[13px] font-medium text-right",
                  "transition-colors duration-200",
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-neutral-700 hover:bg-neutral-100",
                  isCollapsed ? "justify-center" : "justify-between gap-2",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex items-center gap-2.5 min-w-0",
                    isCollapsed ? "justify-center" : "",
                  ].join(" ")}
                >
                  <Icon size={18} className="shrink-0" />
                  {!isCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                </span>

                {!isCollapsed && active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                )}
              </button>
            );
          })}
        </nav>

        {/* ================= Footer actions ================= */}
        <div className="p-3 border-t border-neutral-200 space-y-2 shrink-0">
          {isCollapsed ? (
            <>
              <button
                type="button"
                onClick={handleChangePanel}
                title="تغییر پنل"
                aria-label="تغییر پنل"
                className="w-10 h-10 mx-auto rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-600 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 flex items-center justify-center transition-colors"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={handleLogout}
                title="خروج"
                aria-label="خروج"
                className="w-10 h-10 mx-auto rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 flex items-center justify-center transition-colors"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleChangePanel}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
              >
                <LayoutGrid size={16} />
                تغییر پنل
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
              >
                <LogOut size={16} />
                خروج
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  /* ----------------------------------------------------------------
     Render
  ---------------------------------------------------------------- */
  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex h-full shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile FAB */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed bottom-4 left-4 z-40 w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center"
        aria-label="باز کردن منو"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="absolute inset-y-0 right-0 w-72 bg-white shadow-xl animate-[slideIn_0.2s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent isMobile />
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}