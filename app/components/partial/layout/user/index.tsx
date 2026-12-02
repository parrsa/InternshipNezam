// // // "use client";

// // // import Link from "next/link";
// // // import { usePathname } from "next/navigation";
// // // import { Bell, Search } from "lucide-react";

// // // import QueryProvider from "@/core/provider/ReactQuery";
// // // import {
// // //   HeaderActionsProvider,
// // //   useHeaderAction,
// // // } from "@/core/provider/HeaderActionProvider/HeaderAction";
// // // import { HeaderResetOnRouteChange } from "@/core/provider/HeaderActionProvider/HeaderResetOnRouteChange";
// // // import { useAuthContext } from "@/core/provider/Auth";

// // // import "@/app/globals.css";

// // // import { USER_MENU } from "@/lib/organizationmenu";
// // // import UserPanelSidebar from "@/app/users/components/userPanelSidebar";
// // // import { Input } from "@/app/components/ui/input";
// // // import { useTouchScroll } from "@/lib/useTouchScroll";

// // // const UserLayoutContent = ({ children }: { children: React.ReactNode }) => {
// // //   const pathname = usePathname();
// // //   const lowerPathname = pathname.toLowerCase();
// // //   const { action } = useHeaderAction();
// // //   const { user } = useAuthContext();
// // //   const { sliderRef, startDragging, onDragging, stopDragging } = useTouchScroll();

// // //   const noSideBar = ["/users/login"];
// // //   const isNoSideBar = noSideBar.includes(lowerPathname);

// // //   if (isNoSideBar) {
// // //     return <div className="w-full">{children}</div>;
// // //   }

// // //   const isActive = (href: string) =>
// // //     href === "/users"
// // //       ? pathname === "/users"
// // //       : pathname === href || pathname.startsWith(`${href}/`);

// // //   const activeMenuItem = USER_MENU.find((item) => isActive(item.href));

// // //   return (
// // //     <div
// // //       dir="rtl"
// // //       className="flex w-full bg-neutral-100 mx-auto h-screen text-black "
// // //     >
// // //       <UserPanelSidebar />

// // //       <div className="flex flex-col gap-2 relative w-full h-full min-w-0">
// // //         <div className="md:hidden bg-white border-b border-neutral-300">
// // //           <div className="flex items-center justify-between px-4 h-16">
// // //             <div className="flex items-center gap-3">
// // //               <div className="w-10 h-10 text-sm font-bold rounded-xl bg-[#0a327d1d] text-input-900 flex items-center justify-center">
// // //                 ن م
// // //               </div>
// // //               <div>
// // //                 <p className="font-bold text-base text-neutral-800">
// // //                   {activeMenuItem?.label || "داشبورد کارآموزان"}
// // //                 </p>
// // //                 <p className="text-xs text-neutral-600">خلاصه فعالیت‌های اخیر</p>
// // //               </div>
// // //             </div>

// // //             <div className="flex items-center gap-3">
// // //               <button
// // //                 type="button"
// // //                 className="relative w-10 h-10 flex items-center justify-center"
// // //                 aria-label="اعلان‌ها"
// // //               >
// // //                 <Bell size={20} className="text-neutral-500" />
// // //                 <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
// // //               </button>
// // //               <div className="w-10 h-10 text-sm font-bold rounded-full bg-[#0a327d1d] text-input-900 flex items-center justify-center">
// // //                 {(user?.fullName || "س").charAt(0)}
// // //               </div>
// // //             </div>
// // //           </div>

// // //           <div
// // //             ref={sliderRef}
// // //             onMouseDown={startDragging}
// // //             onMouseMove={onDragging}
// // //             onMouseUp={stopDragging}
// // //             onMouseLeave={stopDragging}
// // //             className="flex gap-2 overflow-x-auto no-scrollbar px-3 py-2 cursor-grab"
// // //           >
// // //             {USER_MENU.map((item) => {
// // //               const Icon = item.icon;
// // //               const active = isActive(item.href);
// // //               return (
// // //                 <Link
// // //                   key={item.href}
// // //                   href={item.href}
// // //                   className={`shrink-0 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${active
// // //                       ? "bg-blue-800 border-blue-800 text-white"
// // //                       : "bg-input-50 border-neutral-100 text-neutral-600 font-medium"
// // //                     }`}
// // //                 >
// // //                   <Icon size={14} />
// // //                   {item.label}
// // //                 </Link>
// // //               );
// // //             })}
// // //           </div>
// // //         </div>

// // //         <div className="hidden md:flex items-center justify-between border-b bg-white border-b-neutral-300 px-5 h-16 ">
// // //           <div className=" w-[30%] ">
// // //             <p className="font-bold text-base text-neutral-800">
// // //               {activeMenuItem?.label || "داشبورد کار اموزان"}
// // //             </p>
// // //             <p className="text-xs text-neutral-600">
// // //               {user?.fullName || "کار اموزان"}
// // //             </p>
// // //           </div>

// // //           <div className="flex w-[70%] justify-end items-center gap-3">
// // //             {action && (
// // //               <div className="flex-1 h-full items-center z-20">{action}</div>
// // //             )}
// // //             <div className=" w-[35%] ">
// // //               <Input
// // //                 variant="default"
// // //                 color="input"
// // //                 className=" mt-2 w-full border-none bg-neutral-50  placeholder:text-neutral-500   placeholder:text-sm "
// // //                 inputSize="sm"
// // //                 placeholder="جستجو در داشبورد کارآموز..."
// // //                 rightIcon={<Search size={18} className=" mt-2 text-neutral-500" />}
// // //               />
// // //             </div>
// // //             <button
// // //               type="button"
// // //               className="relative w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center"
// // //               aria-label="اعلان‌ها"
// // //             >
// // //               <Bell size={18} className="text-neutral-500" />
// // //               <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
// // //             </button>
// // //             <div className="w-10 h-10 text-sm font-bold rounded-full bg-[#0a327d1d] text-input-900 flex items-center justify-center">
// // //               {(user?.fullName || "س").charAt(0)}
// // //             </div>
// // //           </div>
// // //         </div>

// // //         <div className="w-full rounded-xl mt-2 overflow-auto no-scrollbar flex-1">
// // //           {children}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default function UserLayout({ children }: { children: React.ReactNode }) {
// // //   return (
// // //     <QueryProvider>
// // //       <HeaderActionsProvider>
// // //         <HeaderResetOnRouteChange />
// // //         <UserLayoutContent>{children}</UserLayoutContent>
// // //       </HeaderActionsProvider>
// // //     </QueryProvider>
// // //   );
// // // }

// // "use client";

// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { Bell, Search } from "lucide-react";

// // import QueryProvider from "@/core/provider/ReactQuery";
// // import {
// //   HeaderActionsProvider,
// //   useHeaderAction,
// // } from "@/core/provider/HeaderActionProvider/HeaderAction";
// // import { HeaderResetOnRouteChange } from "@/core/provider/HeaderActionProvider/HeaderResetOnRouteChange";
// // import { useAuthContext } from "@/core/provider/Auth";

// // import "@/app/globals.css";

// // import { USER_MENU } from "@/lib/organizationmenu";
// // import UserPanelSidebar from "@/app/users/components/userPanelSidebar";
// // import { Input } from "@/app/components/ui/input";
// // import { useTouchScroll } from "@/lib/useTouchScroll";

// // const normalizePath = (path: string) => path.replace(/\/$/, "");

// // const UserLayoutContent = ({ children }: { children: React.ReactNode }) => {
// //   const pathname = usePathname();
// //   const lowerPathname = pathname.toLowerCase();
// //   const { action } = useHeaderAction();
// //   const { user } = useAuthContext();
// //   const { sliderRef, startDragging, onDragging, stopDragging } = useTouchScroll();

// //   const noSideBar = ["/users/login"];
// //   const isNoSideBar = noSideBar.includes(lowerPathname);

// //   if (isNoSideBar) {
// //     return <div className="w-full">{children}</div>;
// //   }

// //   const isActive = (href: string) => {
// //     const cleanPathname = normalizePath(pathname);
// //     const cleanHref = normalizePath(href);

// //     if (cleanHref === "/users") {
// //       return cleanPathname === "/users";
// //     }

// //     return (
// //       cleanPathname === cleanHref ||
// //       cleanPathname.startsWith(`${cleanHref}/`)
// //     );
// //   };

// //   const activeMenuItem = USER_MENU.find((item) => isActive(item.href));

// //   return (
// //     <div
// //       dir="rtl"
// //       className="flex w-full bg-neutral-100 mx-auto h-screen text-black"
// //     >
// //       <UserPanelSidebar />

// //       <div className="flex flex-col gap-2 relative w-full h-full min-w-0">
// //         {/* هدر موبایل */}
// //         <div className="md:hidden bg-white border-b border-neutral-300">
// //           <div className="flex items-center justify-between px-4 h-16">
// //             <div className="flex items-center gap-3">
// //               <div className="w-10 h-10 text-sm font-bold rounded-xl bg-[#0a327d1d] text-input-900 flex items-center justify-center">
// //                 ن م
// //               </div>
// //               <div>
// //                 <p className="font-bold text-base text-neutral-800">
// //                   {activeMenuItem?.label || "داشبورد کارآموزان"}
// //                 </p>
// //                 <p className="text-xs text-neutral-600">خلاصه فعالیت‌های اخیر</p>
// //               </div>
// //             </div>

// //             <div className="flex items-center gap-3">
// //               <button
// //                 type="button"
// //                 className="relative w-10 h-10 flex items-center justify-center"
// //                 aria-label="اعلان‌ها"
// //               >
// //                 <Bell size={20} className="text-neutral-500" />
// //                 <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
// //               </button>
// //               <div className="w-10 h-10 text-sm font-bold rounded-full bg-[#0a327d1d] text-input-900 flex items-center justify-center">
// //                 {(user?.fullName || "س").charAt(0)}
// //               </div>
// //             </div>
// //           </div>

// //           <div
// //             ref={sliderRef}
// //             onMouseDown={startDragging}
// //             onMouseMove={onDragging}
// //             onMouseUp={stopDragging}
// //             onMouseLeave={stopDragging}
// //             className="flex gap-2 overflow-x-auto no-scrollbar px-3 py-2 cursor-grab"
// //           >
// //             {USER_MENU.map((item) => {
// //               const Icon = item.icon;
// //               const active = isActive(item.href);
// //               return (
// //                 <Link
// //                   key={item.href}
// //                   href={item.href}
// //                   className={`shrink-0 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${
// //                     active
// //                       ? "bg-blue-800 border-blue-800 text-white"
// //                       : "bg-input-50 border-neutral-100 text-neutral-600 font-medium"
// //                   }`}
// //                 >
// //                   <Icon size={14} />
// //                   {item.label}
// //                 </Link>
// //               );
// //             })}
// //           </div>
// //         </div>

// //         {/* هدر دسکتاپ */}
// //         <div className="hidden md:flex items-center justify-between border-b bg-white border-b-neutral-300 px-5 h-16">
// //           <div className="w-[30%]">
// //             <p className="font-bold text-base text-neutral-800">
// //               {activeMenuItem?.label || "داشبورد کار اموزان"}
// //             </p>
// //             <p className="text-xs text-neutral-600">
// //               {user?.fullName || "کار اموزان"}
// //             </p>
// //           </div>

// //           <div className="flex w-[70%] justify-end items-center gap-3">
// //             {action && (
// //               <div className="flex-1 h-full items-center z-20">{action}</div>
// //             )}
// //             <div className="w-[35%]">
// //               <Input
// //                 variant="default"
// //                 color="input"
// //                 className="mt-2 w-full border-none bg-neutral-50 placeholder:text-neutral-500 placeholder:text-sm"
// //                 inputSize="sm"
// //                 placeholder="جستجو در داشبورد کارآموز..."
// //                 rightIcon={<Search size={18} className="mt-2 text-neutral-500" />}
// //               />
// //             </div>
// //             <button
// //               type="button"
// //               className="relative w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center"
// //               aria-label="اعلان‌ها"
// //             >
// //               <Bell size={18} className="text-neutral-500" />
// //               <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
// //             </button>
// //             <div className="w-10 h-10 text-sm font-bold rounded-full bg-[#0a327d1d] text-input-900 flex items-center justify-center">
// //               {(user?.fullName || "س").charAt(0)}
// //             </div>
// //           </div>
// //         </div>

// //         <div className="w-full rounded-xl mt-2 overflow-auto no-scrollbar flex-1">
// //           {children}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default function UserLayout({ children }: { children: React.ReactNode }) {
// //   return (
// //     <QueryProvider>
// //       <HeaderActionsProvider>
// //         <HeaderResetOnRouteChange />
// //         <UserLayoutContent>{children}</UserLayoutContent>
// //       </HeaderActionsProvider>
// //     </QueryProvider>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { usePathname, useRouter } from "next/navigation";
// import { X, LogOut, ChevronLeft, LayoutGrid } from "lucide-react";

// import { USER_MENU } from "@/lib/organizationmenu";
// import { useAuthContext } from "@/core/provider/Auth";

// const normalizePath = (path: string) => path.replace(/\/$/, "");

// export default function UserPanelSidebar() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const { user, Logout } = useAuthContext();
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const initial = (user?.fullName || user?.firstName || "س")
//     .trim()
//     .charAt(0);

//   const isActive = (href: string) => {
//     const cleanPathname = normalizePath(pathname);
//     const cleanHref = normalizePath(href);

//     if (cleanHref === "/users") {
//       return cleanPathname === "/users";
//     }

//     return (
//       cleanPathname === cleanHref ||
//       cleanPathname.startsWith(`${cleanHref}/`)
//     );
//   };

//   /* ✅ ناوبری با اسلش انتهایی برای هماهنگی با trailingSlash */
//   const handleNavigate = (href: string) => {
//     if (isActive(href)) {
//       setMobileOpen(false);
//       return;
//     }
//     const target = href.endsWith("/") ? href : `${href}/`;
//     router.push(target);
//     setMobileOpen(false);
//   };

//   /* ✅ تغییر پنل — بدون logout، فقط برو به صفحه انتخاب نقش */
//   const handleChangePanel = () => {
//     setMobileOpen(false);
//     router.push("/");
//   };

//   /* ✅ خروج واقعی — Logout از AuthContext (به SSO می‌فرستد) */
//   const handleLogout = () => {
//     setMobileOpen(false);
//     Logout();
//   };

//   /* ---------------- Sidebar Content ---------------- */
//   const SidebarContent = () => (
//     <div className="flex flex-col h-full w-64 bg-white border-l border-neutral-200">
//       {/* Header / Logo */}
//       <div className="flex items-center gap-3 px-4 h-16 border-b border-neutral-200 shrink-0">
//         <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-sm font-bold flex items-center justify-center shadow-sm">
//           ن م
//         </div>
//         <div className="min-w-0">
//           <p className="font-bold text-sm text-neutral-800 truncate">
//             سامانه کارآموزی
//           </p>
//           <p className="text-[11px] text-neutral-500 truncate">پنل کارآموز</p>
//         </div>
//       </div>

//       {/* Menu */}
//       <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1 no-scrollbar">
//         {USER_MENU.map((item: any) => {
//           const Icon = item.icon;
//           const active = isActive(item.href);

//           return (
//             <div key={item.href}>
//               <button
//                 type="button"
//                 onClick={() => handleNavigate(item.href)}
//                 className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-right group ${
//                   active
//                     ? "bg-blue-50 text-blue-700 border border-blue-100 shadow-sm"
//                     : "text-neutral-600 border border-transparent hover:bg-neutral-50"
//                 }`}
//                 aria-current={active ? "page" : undefined}
//               >
//                 <Icon
//                   size={18}
//                   className={
//                     active
//                       ? "text-blue-600"
//                       : "text-neutral-400 group-hover:text-neutral-600"
//                   }
//                 />
//                 <span className="flex-1 truncate">{item.label}</span>
//                 {active && (
//                   <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
//                 )}
//               </button>

//               {item.menu && item.menu.length > 0 && (
//                 <div className="ms-7 mt-1 space-y-0.5 border-s-2 border-neutral-100 ps-2">
//                   {item.menu.map((sub: any) => {
//                     const SubIcon = sub.icon;
//                     const subActive = isActive(sub.href);

//                     return (
//                       <button
//                         key={sub.href}
//                         type="button"
//                         onClick={() => handleNavigate(sub.href)}
//                         className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[13px] text-right transition-colors ${
//                           subActive
//                             ? "bg-blue-50 text-blue-700 font-medium"
//                             : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-700"
//                         }`}
//                       >
//                         {SubIcon && <SubIcon size={14} />}
//                         <span className="flex-1 truncate">{sub.label}</span>
//                         <ChevronLeft
//                           size={12}
//                           className="text-neutral-300 shrink-0"
//                         />
//                       </button>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </nav>

//       {/* Footer / User + Actions */}
//       <div className="border-t border-neutral-200 p-3 space-y-2 shrink-0">
//         <div className="flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-xl ps-1 pe-3 py-1.5">
//           <div className="w-8 h-8 text-xs font-bold rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
//             {initial}
//           </div>
//           <div className="leading-tight min-w-0 flex-1">
//             <p className="text-xs font-semibold text-neutral-800 truncate">
//               {user?.fullName || "کاربر"}
//             </p>
//             <p className="text-[10px] text-neutral-500 truncate">کارآموز</p>
//           </div>
//         </div>

//         {/* ✅ تغییر پنل — بدون logout */}
//         <button
//           type="button"
//           onClick={handleChangePanel}
//           className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
//         >
//           <LayoutGrid size={16} />
//           تغییر پنل
//         </button>

//         {/* ✅ خروج واقعی */}
//         <button
//           type="button"
//           onClick={handleLogout}
//           className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
//         >
//           <LogOut size={16} />
//           خروج
//         </button>
//       </div>
//     </div>
//   );

//   /* ---------------- Render ---------------- */
//   return (
//     <>
//       <aside className="hidden md:flex h-full shrink-0">
//         <SidebarContent />
//       </aside>

//       {/* Mobile FAB */}
//       <button
//         type="button"
//         onClick={() => setMobileOpen(true)}
//         className="md:hidden fixed bottom-4 left-4 z-40 w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center"
//         aria-label="باز کردن منو"
//       >
//         <svg
//           width="20"
//           height="20"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         >
//           <line x1="3" y1="6" x2="21" y2="6" />
//           <line x1="3" y1="12" x2="21" y2="12" />
//           <line x1="3" y1="18" x2="21" y2="18" />
//         </svg>
//       </button>

//       {/* Mobile Drawer */}
//       {mobileOpen && (
//         <div
//           className="fixed inset-0 z-50 bg-black/40 md:hidden"
//           onClick={() => setMobileOpen(false)}
//         >
//           <div
//             className="absolute inset-y-0 right-0 w-72 bg-white shadow-xl animate-[slideIn_0.2s_ease-out]"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               type="button"
//               onClick={() => setMobileOpen(false)}
//               className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center"
//               aria-label="بستن"
//             >
//               <X size={16} />
//             </button>
//             <SidebarContent />
//           </div>
//         </div>
//       )}

//       <style jsx global>{`
//         @keyframes slideIn {
//           from {
//             transform: translateX(100%);
//           }
//           to {
//             transform: translateX(0);
//           }
//         }
//       `}</style>
//     </>
//   );
// }
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

import QueryProvider from "@/core/provider/ReactQuery";
import {
  HeaderActionsProvider,
  useHeaderAction,
} from "@/core/provider/HeaderActionProvider/HeaderAction";
import { HeaderResetOnRouteChange } from "@/core/provider/HeaderActionProvider/HeaderResetOnRouteChange";
import { useAuthContext } from "@/core/provider/Auth";

import "@/app/globals.css";

import { USER_MENU } from "@/lib/organizationmenu";
import UserPanelSidebar from "@/app/users/components/userPanelSidebar";
import { Input } from "@/app/components/ui/input";
import { useTouchScroll } from "@/lib/useTouchScroll";

const normalizePath = (path: string) => path.replace(/\/$/, "");

const UserLayoutContent = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const lowerPathname = pathname.toLowerCase();
  const { action } = useHeaderAction();
  const { user } = useAuthContext();
  const { sliderRef, startDragging, onDragging, stopDragging } = useTouchScroll();

  const noSideBar = ["/users/login"];
  const isNoSideBar = noSideBar.includes(lowerPathname);

  if (isNoSideBar) {
    return <div className="w-full">{children}</div>;
  }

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

  const activeMenuItem = USER_MENU.find((item) => isActive(item.href));

  return (
    <div
      dir="rtl"
      className="flex w-full bg-neutral-100 mx-auto h-screen text-black"
    >
      <UserPanelSidebar />

      <div className="flex flex-col gap-2 relative w-full h-full min-w-0">
        {/* هدر موبایل */}
        <div className="md:hidden bg-white border-b border-neutral-300">
          <div className="flex items-center justify-between px-4 h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 text-sm font-bold rounded-xl bg-[#0a327d1d] text-input-900 flex items-center justify-center">
                ن م
              </div>
              <div>
                <p className="font-bold text-base text-neutral-800">
                  {activeMenuItem?.label || "داشبورد کارآموزان"}
                </p>
                <p className="text-xs text-neutral-600">خلاصه فعالیت‌های اخیر</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="relative w-10 h-10 flex items-center justify-center"
                aria-label="اعلان‌ها"
              >
                <Bell size={20} className="text-neutral-500" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
              </button>
              <div className="w-10 h-10 text-sm font-bold rounded-full bg-[#0a327d1d] text-input-900 flex items-center justify-center">
                {(user?.fullName || "س").charAt(0)}
              </div>
            </div>
          </div>

          <div
            ref={sliderRef}
            onMouseDown={startDragging}
            onMouseMove={onDragging}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className="flex gap-2 overflow-x-auto no-scrollbar px-3 py-2 cursor-grab"
          >
            {USER_MENU.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={`${item.href}/`}
                  className={`shrink-0 flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${
                    active
                      ? "bg-blue-800 border-blue-800 text-white"
                      : "bg-input-50 border-neutral-100 text-neutral-600 font-medium"
                  }`}
                >
                  <Icon size={14} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* هدر دسکتاپ */}
        <div className="hidden md:flex items-center justify-between border-b bg-white border-b-neutral-300 px-5 h-16">
          <div className="w-[30%]">
            <p className="font-bold text-base text-neutral-800">
              {activeMenuItem?.label || "داشبورد کار اموزان"}
            </p>
            <p className="text-xs text-neutral-600">
              {user?.fullName || "کار اموزان"}
            </p>
          </div>

          <div className="flex w-[70%] justify-end items-center gap-3">
            {action && (
              <div className="flex-1 h-full items-center z-20">{action}</div>
            )}
            <div className="w-[35%]">
              <Input
                variant="default"
                color="input"
                className="mt-2 w-full border-none bg-neutral-50 placeholder:text-neutral-500 placeholder:text-sm"
                inputSize="sm"
                placeholder="جستجو در داشبورد کارآموز..."
                rightIcon={<Search size={18} className="mt-2 text-neutral-500" />}
              />
            </div>
            <button
              type="button"
              className="relative w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center"
              aria-label="اعلان‌ها"
            >
              <Bell size={18} className="text-neutral-500" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <div className="w-10 h-10 text-sm font-bold rounded-full bg-[#0a327d1d] text-input-900 flex items-center justify-center">
              {(user?.fullName || "س").charAt(0)}
            </div>
          </div>
        </div>

        <div className="w-full rounded-xl mt-2 overflow-auto no-scrollbar flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <HeaderActionsProvider>
        <HeaderResetOnRouteChange />
        <UserLayoutContent>{children}</UserLayoutContent>
      </HeaderActionsProvider>
    </QueryProvider>
  );
}