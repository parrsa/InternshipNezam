// // "use client";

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

// // import { Input } from "@/app/components/ui/input";
// // import SuperVisor from "@/app/supervisor/components";
// // import MobileMenuSlider from "../../../../../app/supervisor/components/mobileMenuSlider";

// // const AdminLayoutContent = ({
// //   children,
// // }: {
// //   children: React.ReactNode;
// // }) => {
// //   const pathname = usePathname();
// //   const lowerPathname = pathname.toLowerCase();
// //   const { action } = useHeaderAction();
// //   const { user } = useAuthContext();

// //   const noSideBar = ["/supervisor/login"];
// //   const isNoSideBar = noSideBar.includes(lowerPathname);

// //   if (isNoSideBar) {
// //     return <div className="w-full">{children}</div>;
// //   }

// //   return (
// //     <div
// //       dir="rtl"
// //       className="flex w-full bg-neutral-100 mx-auto h-screen text-black"
// //     >
// //       {/* سایدبار دسکتاپ — در موبایل مخفی */}
// //       <div className="hidden sm:flex">
// //         <SuperVisor />
// //       </div>

// //       <div className="flex flex-col gap-2 relative w-full h-full min-w-0">
// //         {/* هدر */}
// //         <div className="flex items-center justify-between border-b bg-white border-b-neutral-300 px-5 h-16">
// //           <div className="w-[30%] max-sm:w-full">
// //             <div className="flex-1 h-full items-center z-20">{action}</div>
// //           </div>

// //           <div className="flex w-[70%] justify-end items-center gap-3">
// //             {/* جستجو — در موبایل مخفی */}
// //             <div className="hidden sm:block w-[35%]">
// //               <Input
// //                 variant="default"
// //                 color="input"
// //                 inputSize="sm"
// //                 placeholder="جستجو در داشبورد کارآموز…"
// //                 className="mt-2 w-full border-none bg-neutral-50 placeholder:text-neutral-500 placeholder:text-sm"
// //                 rightIcon={
// //                   <Search size={18} className="mt-2 text-neutral-500" />
// //                 }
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

// //         {/* اسلایدر منوی موبایل — فقط در موبایل */}
// //         <MobileMenuSlider />

// //         <div className="w-full rounded-xl mt-2 overflow-auto no-scrollbar flex-1">
// //           {children}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default function OrganizationLayout({
// //   children,
// // }: {
// //   children: React.ReactNode;
// // }) {
// //   return (
// //     <QueryProvider>
// //       <HeaderActionsProvider>
// //         <HeaderResetOnRouteChange />
// //         <AdminLayoutContent>{children}</AdminLayoutContent>
// //       </HeaderActionsProvider>
// //     </QueryProvider>
// //   );
// // }

// "use client";

// import { usePathname } from "next/navigation";
// import { Bell, Search } from "lucide-react";

// import QueryProvider from "@/core/provider/ReactQuery";
// import {
//   HeaderActionsProvider,
//   useHeaderAction,
// } from "@/core/provider/HeaderActionProvider/HeaderAction";
// import { HeaderResetOnRouteChange } from "@/core/provider/HeaderActionProvider/HeaderResetOnRouteChange";
// import { useAuthContext } from "@/core/provider/Auth";
// import "@/app/globals.css";

// import { Input } from "@/app/components/ui/input";
// import SuperVisor from "@/app/supervisor/components";
// import MobileMenuSlider from "../../../../../app/supervisor/components/mobileMenuSlider";

// const AdminLayoutContent = ({ children }: { children: React.ReactNode }) => {
//   const pathname = usePathname();
//   const lowerPathname = pathname.toLowerCase();
//   const { action } = useHeaderAction();
//   const { user } = useAuthContext();

//   const noSideBar = ["/supervisor/login"];
//   const isNoSideBar = noSideBar.includes(lowerPathname);

//   if (isNoSideBar) {
//     return <div className="w-full">{children}</div>;
//   }

//   const initial = (user?.fullName || user?.firstName || "س")
//     .trim()
//     .charAt(0);

//   return (
//     <div
//       dir="rtl"
//       className="flex w-full bg-neutral-100 mx-auto h-screen text-black"
//     >
//       {/* سایدبار دسکتاپ */}
//       <div className="hidden md:flex h-full shrink-0">
//         <SuperVisor />
//       </div>

//       <div className="flex flex-col relative w-full h-full min-w-0">
//         {/* ---------------- Header ---------------- */}
//         <div className="flex items-center justify-between border-b bg-white border-neutral-200 px-4 md:px-6 h-16 sticky top-0 z-30 shrink-0">
//           {/* right: action / title */}
//           <div className="flex items-center gap-3 min-w-0 flex-1">
//             <div className="flex-1 min-w-0">{action}</div>
//           </div>

//           {/* left: actions */}
//           <div className="flex items-center gap-2 md:gap-3 shrink-0">
//             {/* search (desktop only) */}
//             <div className="hidden md:block w-[280px]">
//               <Input
//                 variant="default"
//                 color="input"
//                 inputSize="sm"
//                 placeholder="جستجو در داشبورد سرپرست..."
//                 className="w-full border-none bg-neutral-50 placeholder:text-neutral-500 placeholder:text-sm"
//                 rightIcon={
//                   <Search size={18} className="text-neutral-500" />
//                 }
//               />
//             </div>

//             <button
//               type="button"
//               className="relative w-10 h-10 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors"
//               aria-label="اعلان‌ها"
//             >
//               <Bell size={18} className="text-neutral-600" />
//               <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
//             </button>

//             {/* profile (desktop) */}
//             <div className="hidden md:flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-full ps-1 pe-3 py-1">
//               <div className="w-8 h-8 text-xs font-bold rounded-full bg-blue-600 text-white flex items-center justify-center">
//                 {initial}
//               </div>
//               <div className="leading-tight">
//                 <p className="text-xs font-semibold text-neutral-800 max-w-[120px] truncate">
//                   {user?.fullName || "کاربر"}
//                 </p>
//                 <p className="text-[10px] text-neutral-500">سرپرست</p>
//               </div>
//             </div>

//             {/* profile (mobile) */}
//             <div className="md:hidden w-9 h-9 text-sm font-bold rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
//               {initial}
//             </div>
//           </div>
//         </div>

//         {/* اسلایدر منوی موبایل */}
//         <MobileMenuSlider />

//         {/* ---------------- Content ---------------- */}
//         <div className="w-full overflow-auto no-scrollbar flex-1 p-3 md:p-4">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <QueryProvider>
//       <HeaderActionsProvider>
//         <HeaderResetOnRouteChange />
//         <AdminLayoutContent>{children}</AdminLayoutContent>
//       </HeaderActionsProvider>
//     </QueryProvider>
//   );
// }
"use client";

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

import { Input } from "@/app/components/ui/input";
import SuperVisor from "@/app/supervisor/components";
import MobileMenuSlider from "../../../../../app/supervisor/components/mobileMenuSlider";

const AdminLayoutContent = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const lowerPathname = pathname.toLowerCase();
  const { action } = useHeaderAction();
  const { user } = useAuthContext();

  const noSideBar = ["/supervisor/login"];
  const isNoSideBar = noSideBar.includes(lowerPathname);

  if (isNoSideBar) {
    return <div className="w-full">{children}</div>;
  }

  const initial = (user?.fullName || user?.firstName || "س")
    .trim()
    .charAt(0);

  return (
    <div
      dir="rtl"
      className="flex w-full bg-neutral-100 mx-auto h-screen text-black"
    >
      {/* سایدبار دسکتاپ */}
      <div className="hidden md:flex h-full shrink-0">
        <SuperVisor />
      </div>

      <div className="flex flex-col relative w-full h-full min-w-0">
        {/* ---------------- Header ---------------- */}
        <div className="flex items-center justify-between border-b bg-white border-neutral-200 px-4 md:px-6 h-16 sticky top-0 z-30 shrink-0">
          {/* right: action / title */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="flex-1 min-w-0">{action}</div>
          </div>

          {/* left: actions */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            {/* search (desktop only) */}
            <div className="hidden md:block w-[280px]">
              <Input
                variant="default"
                color="input"
                inputSize="sm"
                placeholder="جستجو در داشبورد سرپرست..."
                className="w-full border-none bg-neutral-50 placeholder:text-neutral-500 placeholder:text-sm"
                rightIcon={<Search size={18} className="text-neutral-500" />}
              />
            </div>

            <button
              type="button"
              className="relative w-10 h-10 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center hover:bg-neutral-100 transition-colors"
              aria-label="اعلان‌ها"
            >
              <Bell size={18} className="text-neutral-600" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            {/* profile (desktop) */}
            <div className="hidden md:flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-full ps-1 pe-3 py-1">
              <div className="w-8 h-8 text-xs font-bold rounded-full bg-blue-600 text-white flex items-center justify-center">
                {initial}
              </div>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-neutral-800 max-w-[120px] truncate">
                  {user?.fullName || "کاربر"}
                </p>
                <p className="text-[10px] text-neutral-500">سرپرست</p>
              </div>
            </div>

            {/* profile (mobile) */}
            <div className="md:hidden w-9 h-9 text-sm font-bold rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm">
              {initial}
            </div>
          </div>
        </div>

        {/* اسلایدر منوی موبایل */}
        <MobileMenuSlider />

        {/* ---------------- Content ---------------- */}
        <div className="w-full overflow-auto no-scrollbar flex-1 p-3 md:p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryProvider>
      <HeaderActionsProvider>
        <HeaderResetOnRouteChange />
        <AdminLayoutContent>{children}</AdminLayoutContent>
      </HeaderActionsProvider>
    </QueryProvider>
  );
}