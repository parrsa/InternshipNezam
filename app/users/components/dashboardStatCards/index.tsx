// import { statCards } from "../../data";

// function DashboardStatCards() {
//   return (
//     <div
//       dir="ltr"
//       className="grid w-full grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4"
//     >
//       {statCards.map((card) => {
//         const Icon = card.icon;

//         return (
//           <article
//             key={card.title}
//             className="h-27.5 rounded-xl border border-slate-300 bg-white px-5 py-3 shadow-xs"
//           >
//             <div
//               className="flex h-full items-start justify-between gap-2"
//             >
//               <div
//                 className="flex min-w-0 flex-1 flex-col items-end text-right"
//               >
//                 <h3
//                   className="text-2xs text-nowrap font-medium leading-6 text-slate-600"
//                 >
//                   {card.title}
//                 </h3>

//                 <div
//                   className="text-xl font-bold leading-9 tracking-tight text-slate-950"
//                 >
//                   {card.value}
//                 </div>

//                 <span
//                   className={`inline-flex w-fit items-center rounded-full border px-2 py-0.5 text-[9px] font-medium leading-4 ${card.badgeClass}`}
//                 >
//                   {card.badge}
//                 </span>
//               </div>

//               <div
//                 className="flex h-10.5 w-10.75 mt-1 items-center justify-center rounded-lg bg-indigo-50"
//               >
//                 <Icon
//                   size={22}
//                   strokeWidth={1.8}
//                   className="text-blue-700"
//                 />
//               </div>
//             </div>
//           </article>
//         );
//       })}
//     </div>
//   );
// }

// export default DashboardStatCards;
"use client";

import { useMemo } from "react";
import {
    CheckCircle2,
    ClipboardList,
    Clock3,
    Star,
} from "lucide-react";
import { useAuthContext } from "@/core/provider/Auth";
import { useGetReports } from "@/core/services/Trainee/queris";

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

type StatCard = {
    title: string;
    value: string;
    badge: string;
    icon: typeof Clock3;
    badgeClass: string;
};

/* ============================================================
   تشخیص وضعیت گزارش از statusTitle
   ============================================================ */
type ReportCategory = "approved" | "pending" | "rejected" | "unknown";

function categorizeReport(statusTitle?: string): ReportCategory {
    const t = (statusTitle || "").trim();

    if (!t) return "pending"; // پیش‌فرض: بدون وضعیت = در انتظار

    // تأیید شده
    if (
        t.includes("تأیید") ||
        t.includes("تایید") ||
        t.includes("approved")
    )
        return "approved";

    // رد شده
    if (t.includes("رد") || t.includes("reject")) return "rejected";

    // در حال بررسی / پیش‌نویس / ارسال شده / منتظر
    if (
        t.includes("انتظار") ||
        t.includes("بررسی") ||
        t.includes("پیش") ||
        t.includes("ارسال") ||
        t.includes("نویس") ||
        t.includes("منتظر")
    )
        return "pending";

    return "unknown";
}

function DashboardStatCards() {
    const { user } = useAuthContext();
    const traineeId = Number(user?.id ?? 0);

    const { data, isLoading } = useGetReports(traineeId);
    const reports = useMemo(() => data?.data ?? [], [data]);

    // شمارش بر اساس دسته
    const { approved, pending, rejected, totalHours } = useMemo(() => {
        let approved = 0;
        let pending = 0;
        let rejected = 0;
        let totalHours = 0;

        reports.forEach((r: any) => {
            const cat = categorizeReport(r.statusTitle);
            if (cat === "approved") approved++;
            else if (cat === "rejected") rejected++;
            else pending++; // pending یا unknown

            totalHours += Number(r.workingTime) || 0;
        });

        return { approved, pending, rejected, totalHours };
    }, [reports]);

    const loading = isLoading ? "..." : null;

    const cards: StatCard[] = [
        {
            title: "کل گزارش‌ها",
            value: loading ?? fa(reports.length),
            badge: "در سامانه",
            icon: ClipboardList,
            badgeClass: "bg-blue-50 text-blue-900 border-blue-200",
        },
        {
            title: "گزارش‌های تأیید شده",
            value: loading ?? fa(approved),
            badge: "تأیید نهایی",
            icon: CheckCircle2,
            badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
        },
        {
            title: "در حال بررسی",
            value: loading ?? fa(pending),
            badge: "منتظر بررسی",
            icon: Clock3,
            badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
        },
        {
            title: "کل ساعت کارآموزی",
            value: loading ?? fa(totalHours),
            badge: `${fa(rejected)} رد شده`,
            icon: Star,
            badgeClass: "bg-indigo-50 text-indigo-900 border-indigo-200",
        },
    ];

    return (
        <div
            dir="ltr"
            className="grid w-full grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <article
                        key={card.title}
                        className="h-27.5 rounded-xl border border-slate-300 bg-white px-5 py-3 shadow-xs"
                    >
                        <div className="flex h-full items-start justify-between gap-2">
                            <div className="flex min-w-0 flex-1 flex-col items-end text-right">
                                <h3 className="text-2xs text-nowrap font-medium leading-6 text-slate-600">
                                    {card.title}
                                </h3>
                                <div className="text-xl font-bold leading-9 tracking-tight text-slate-950">
                                    {card.value}
                                </div>
                                <span
                                    className={`inline-flex w-fit items-center rounded-full border px-2 py-0.5 text-[9px] font-medium leading-4 ${card.badgeClass}`}
                                >
                                    {card.badge}
                                </span>
                            </div>
                            <div className="flex h-10.5 w-10.75 mt-1 items-center justify-center rounded-lg bg-indigo-50">
                                <Icon
                                    size={22}
                                    strokeWidth={1.8}
                                    className="text-blue-700"
                                />
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export default DashboardStatCards;