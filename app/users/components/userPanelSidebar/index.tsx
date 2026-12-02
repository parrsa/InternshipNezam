// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Building2 } from "lucide-react";

// import { useAuthContext } from "@/core/provider/Auth";
// import { USER_MENU } from "@/lib/organizationmenu";


// // const isActivePath = (
// //     pathname: string,
// //     href: string
// // ) => {
// //     if (href === "/users") {
// //         return pathname === "/users";
// //     }

// //     return (
// //         pathname === href ||
// //         pathname.startsWith(`${href}/`)
// //     );
// // };

// const isActivePath = (pathname: string, href: string) => {
//     // حذف اسلش انتهایی از هر دو مسیر برای مقایسه‌ی دقیق
//     const normalize = (path: string) => path.replace(/\/$/, "");
//     const cleanPathname = normalize(pathname);
//     const cleanHref = normalize(href);

//     if (cleanHref === "/users") {
//         return cleanPathname === "/users";
//     }

//     return (
//         cleanPathname === cleanHref ||
//         cleanPathname.startsWith(`${cleanHref}/`)
//     );
// };
// export default function UserPanelSidebar() {
//     const pathname = usePathname();
//     const { user } = useAuthContext();

//     return (
//         <aside
//             dir="rtl"
//             className="hidden md:flex w-72 shrink-0 h-full bg-[#f4f6ffe9] flex-col border-l border-neutral-300 overflow-hidden"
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
//                 {USER_MENU.map((item) => {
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
//                             {!!item.tag && (
//                                 <span
//                                     className={`text-3xs w-9 h-5 rounded-full flex items-center justify-center ${active
//                                         ? "bg-white/20 text-white"
//                                         : "bg-input-100 border-indigo-200 border text-input-800"
//                                         }`}
//                                 >
//                                     {item.tag}
//                                 </span>
//                             )}
//                         </Link>
//                     );
//                 })}
//             </nav>
//         </aside>
//     );
// // }
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useAuthContext } from "@/core/provider/Auth";
// import { USER_MENU } from "@/lib/organizationmenu";

// const normalizePath = (path: string) => path.replace(/\/$/, "");

// const isActivePath = (pathname: string, href: string) => {
//     const cleanPathname = normalizePath(pathname);
//     const cleanHref = normalizePath(href);

//     if (cleanHref === "/users") {
//         return cleanPathname === "/users";
//     }

//     return (
//         cleanPathname === cleanHref ||
//         cleanPathname.startsWith(`${cleanHref}/`)
//     );
// };

// export default function UserPanelSidebar() {
//     const pathname = usePathname();
//     const { user } = useAuthContext();

//     return (
//         <aside
//             dir="rtl"
//             className="hidden md:flex w-72 shrink-0 h-full bg-[#f4f6ffe9] flex-col border-l border-neutral-300 overflow-hidden"
//         >
//             <div className="p-3 h-16 border-b border-neutral-300">
//                 <div className="flex w-full gap-2">
//                     <div className="w-9 h-9 text-sm font-bold rounded-lg bg-[#1b4faf1d] text-input-900 flex items-center justify-center">
//                         ن م
//                     </div>
//                     <div>
//                         <p className="text-xs font-bold text-neutral-800">سامانه کارآموزی</p>
//                         <p className="text-2xs text-neutral-400">سازمان نظام مهندسی تهران</p>
//                     </div>
//                 </div>
//             </div>

//             <div className="p-3 border-b border-neutral-300">
//                 <div className="mt-2 rounded-lg bg-[#6a93df1d] px-3 py-1.5 mb-2">
//                     <p className="text-xs font-semibold text-neutral-700 truncate">
//                         {user?.fullName || "کارآموز"}
//                     </p>
//                     <p className="text-2xs text-neutral-400">کارآموز</p>
//                 </div>
//             </div>

//             <nav className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-1">
//                 {USER_MENU.map((item) => {
//                     const active = isActivePath(pathname, item.href);
//                     const Icon = item.icon;

//                     return (
//                         <Link
//                             key={item.href}
//                             href={item.href}
//                             className={`flex items-center justify-between gap-2 rounded-xl px-2 py-2.5 font-medium text-s transition-colors ${
//                                 active
//                                     ? "bg-blue-800 py-2.5 text-white text-s"
//                                     : "text-neutral-900 hover:bg-input-100"
//                             }`}
//                         >
//                             <span className="flex items-center gap-2.5">
//                                 <Icon size={18} />
//                                 {item.label}
//                             </span>

//                             {!!item.badge && (
//                                 <span
//                                     className={`text-2xs w-5 h-5 rounded-full flex items-center justify-center ${
//                                         active
//                                             ? "bg-white/20 text-white"
//                                             : "bg-orange-100 text-orange-600"
//                                     }`}
//                                 >
//                                     {item.badge}
//                                 </span>
//                             )}
//                             {!!item.tag && (
//                                 <span
//                                     className={`text-3xs w-9 h-5 rounded-full flex items-center justify-center ${
//                                         active
//                                             ? "bg-white/20 text-white"
//                                             : "bg-input-100 border-indigo-200 border text-input-800"
//                                     }`}
//                                 >
//                                     {item.tag}
//                                 </span>
//                             )}
//                         </Link>
//                     );
//                 })}
//             </nav>
//         </aside>
//     );
// }
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  X,
  LogOut,
  ChevronLeft,
  LayoutGrid,
} from "lucide-react";

import { USER_MENU } from "@/lib/organizationmenu";
import { useAuthContext } from "@/core/provider/Auth";

const normalizePath = (path: string) => path.replace(/\/$/, "");

export default function UserPanelSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, Logout } = useAuthContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initial = (user?.fullName || user?.firstName || "س")
    .trim()
    .charAt(0);

  const isActive = (href: string) => {
    const cleanPathname = normalizePath(pathname);
    const cleanHref = normalizePath(href);

    if (cleanHref === "/users") {
      return cleanPathname === "/users";
    }

    return (
      cleanPathname === cleanHref ||
      cleanPathname.startsWith(`${cleanHref}/`)
    );
  };

  /* ✅ ناوبری بدون <Link> */
  const handleNavigate = (href: string) => {
    if (isActive(href)) {
      setMobileOpen(false);
      return;
    }
    router.push(href);
    setMobileOpen(false);
  };

  /* ✅ تغییر پنل — بدون logout، فقط برو به صفحه انتخاب نقش */
  const handleChangePanel = () => {
    setMobileOpen(false);
    router.push("/");
  };

  /* ✅ خروج واقعی — Logout از AuthContext (به SSO می‌فرستد) */
  const handleLogout = () => {
    setMobileOpen(false);
    Logout();
  };

  /* ---------------- Sidebar Content ---------------- */
  const SidebarContent = () => (
    <div className="flex flex-col h-full w-64 bg-white border-l border-neutral-200">
      {/* Header / Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-neutral-200 shrink-0">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-bold flex items-center justify-center shadow-sm">
          ن م
        </div>
        <div className="min-w-0">
          <p className="font-bold text-sm text-neutral-800 truncate">
            سامانه کارآموزی
          </p>
          <p className="text-[11px] text-neutral-500 truncate">
            پنل کارآموز
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1 no-scrollbar">
        {USER_MENU.map((item: any) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <div key={item.href}>
              <button
                type="button"
                onClick={() => handleNavigate(item.href)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-right group ${
                  active
                    ? "bg-blue-50 text-blue-700 border border-blue-100 shadow-sm"
                    : "text-neutral-600 border border-transparent hover:bg-neutral-50"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <Icon
                  size={18}
                  className={
                    active
                      ? "text-blue-600"
                      : "text-neutral-400 group-hover:text-neutral-600"
                  }
                />
                <span className="flex-1 truncate">{item.label}</span>
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                )}
              </button>

              {item.menu && item.menu.length > 0 && (
                <div className="ms-7 mt-1 space-y-0.5 border-s-2 border-neutral-100 ps-2">
                  {item.menu.map((sub: any) => {
                    const SubIcon = sub.icon;
                    const subActive = isActive(sub.href);

                    return (
                      <button
                        key={sub.href}
                        type="button"
                        onClick={() => handleNavigate(sub.href)}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[13px] text-right transition-colors ${
                          subActive
                            ? "bg-blue-50 text-blue-700 font-medium"
                            : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700"
                        }`}
                      >
                        {SubIcon && <SubIcon size={14} />}
                        <span className="flex-1 truncate">{sub.label}</span>
                        <ChevronLeft
                          size={12}
                          className="text-neutral-300 shrink-0"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer / User + Actions */}
      <div className="border-t border-neutral-200 p-3 space-y-2 shrink-0">
        <div className="flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-xl ps-1 pe-3 py-1.5">
          <div className="w-8 h-8 text-xs font-bold rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
            {initial}
          </div>
          <div className="leading-tight min-w-0 flex-1">
            <p className="text-xs font-semibold text-neutral-800 truncate">
              {user?.fullName || "کاربر"}
            </p>
            <p className="text-[10px] text-neutral-500 truncate">کارآموز</p>
          </div>
        </div>

        {/* ✅ تغییر پنل — بدون logout */}
        <button
          type="button"
          onClick={handleChangePanel}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
        >
          <LayoutGrid size={16} />
          تغییر پنل
        </button>

        {/* ✅ خروج واقعی */}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
        >
          <LogOut size={16} />
          خروج
        </button>
      </div>
    </div>
  );

  /* ---------------- Render ---------------- */
  return (
    <>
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
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center"
              aria-label="بستن"
            >
              <X size={16} />
            </button>
            <SidebarContent />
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