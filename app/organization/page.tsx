// "use client";

// import DashboardCardOrg from "./components/dashBoardCardOrg";
// import DistributionChart from "./components/distributionChart";
// import RecentRequests from "./components/recentRequests";
// import TopSupervisors from "./components/topSupervisors";
// import TrendChart from "./components/trendChart";

// export default function OrganizationDashboardPage() {
//   return (
//     <div className="w-full flex flex-col gap-4 px-0 sm:px-5 p-2 items-center justify-center">
//       <DashboardCardOrg />
//       <div className="w-full lg:flex-row flex-col flex items-center justify-center gap-5">
//         <div className=" w-full  lg:w-[65%]">
//           <TrendChart />
//         </div>
//         <div className=" w-full sm:mt-0 mt-3 lg:w-[35%]">
//           <DistributionChart />
//         </div>
//       </div>

//       <div className="w-full lg:flex-row flex-col flex items-center justify-center gap-5">
//         <div className=" w-full lg:w-1/2">
//           <RecentRequests />
//         </div>
//         <div className=" w-full lg:w-1/2">
//           <TopSupervisors />
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useMemo, useState } from "react";
import {
    Award,
    BookOpen,
    CheckCircle2,
    Clock3,
    Building2,
    User,
    Eye,
    ChevronLeft,
} from "lucide-react";
import Link from "next/link";
import { useGetTraineeList } from "@/core/services/Expert/queris";
import { useGetAllSupervisors } from "@/core/services/supervisor/queris";
import { useGetTraineesForConfirm } from "@/core/services/Expert/queris";
import { cn } from "@/lib/cn";

/* ============================================================
   Helpers
   ============================================================ */
const fa = (n: number | string) =>
    new Intl.NumberFormat("fa-IR").format(Number(n) || 0);

const normalize = (v: string) =>
    (v || "").replace(/ي/g, "ی").replace(/ك/g, "ک").toLowerCase().trim();

/* ============================================================
   1) Stats Hook
   ============================================================ */
function useOrgDashboardStats() {
    const traineesQuery = useGetTraineeList({ pageIndex: 1, take: 1 });
    const supervisorsQuery = useGetAllSupervisors({ pageIndex: 1, take: 1 });
    const requestsQuery = useGetTraineesForConfirm({ pageIndex: 0, take: 1 });

    const isLoading =
        traineesQuery.isLoading ||
        supervisorsQuery.isLoading ||
        requestsQuery.isLoading;
    const isError =
        traineesQuery.isError ||
        supervisorsQuery.isError ||
        requestsQuery.isError;

    return {
        isLoading,
        isError,
        totalTrainees: traineesQuery.data?.data?.totalCount ?? 0,
        totalSupervisors: supervisorsQuery.data?.data?.totalCount ?? 0,
        totalRequests: Array.isArray(requestsQuery.data?.data)
            ? requestsQuery.data.data.length
            : 0,
        activeCourses: 0,
        issuedCertificates: 0,
    };
}

/* ============================================================
   2) Stat Cards
   ============================================================ */
type StatCard = {
    title: string;
    value: string;
    badge: string;
    icon: typeof Clock3;
    badgeClass: string;
};

function DashboardCards() {
    const {
        isLoading,
        totalTrainees,
        totalSupervisors,
        totalRequests,
        activeCourses,
        issuedCertificates,
    } = useOrgDashboardStats();

    const loadingText = isLoading ? "..." : null;

    const cards: StatCard[] = [
        {
            title: "کل کارآموزان",
            value: loadingText ?? fa(totalTrainees),
            badge: "در سامانه",
            icon: Clock3,
            badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
        },
        {
            title: "سرپرستان فعال",
            value: loadingText ?? fa(totalSupervisors),
            badge: "در حال سرپرستی",
            icon: BookOpen,
            badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
        },
        {
            title: "درخواست‌های در انتظار",
            value: loadingText ?? fa(totalRequests),
            badge: "نیازمند بررسی",
            icon: CheckCircle2,
            badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
        },
        {
            title: "گواهی‌های صادر شده",
            value: fa(issuedCertificates),
            badge: "به‌زودی",
            icon: Award,
            badgeClass: "bg-blue-50 text-blue-900 border-blue-200",
        },
    ];

    return (
        <div
            dir="ltr"
            className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <div
                        key={card.title}
                        className="h-27.5 rounded-xl border border-slate-300 bg-white px-5 py-3 shadow-xs"
                    >
                        <div className="flex h-full items-start justify-between gap-4">
                            <div className="flex min-w-0 flex-1 flex-col items-end text-right">
                                <h3 className="text-2xs font-medium leading-6 text-slate-600">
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
                                <Icon size={22} strokeWidth={1.8} className="text-blue-700" />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

/* ============================================================
   3) Trainees Panel (لیست کارآموزان)
   ============================================================ */
function TraineesPanel() {
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 5;

    const { data, isLoading, isError } = useGetTraineeList({
        pageIndex: page,
        take: PAGE_SIZE,
    });

    const items = data?.data?.items ?? [];
    const total = data?.data?.totalCount ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    return (
        <div className="w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            {/* هدر */}
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <User size={16} className="text-blue-800" />
                    <h3 className="text-sm font-bold text-neutral-900">
                        آخرین کارآموزان
                    </h3>
                </div>
                <Link
                    href="/organization/trainees"
                    className="flex items-center gap-1 text-2xs font-bold text-blue-700 hover:underline"
                >
                    <span>مشاهده همه</span>
                    <ChevronLeft size={14} />
                </Link>
            </div>

            {isLoading ? (
                <div className="py-8 text-center text-2xs text-neutral-500">
                    در حال بارگذاری...
                </div>
            ) : isError ? (
                <div className="py-8 text-center text-2xs text-red-600">
                    خطا در دریافت کارآموزان
                </div>
            ) : items.length === 0 ? (
                <div className="py-8 text-center text-2xs text-neutral-500">
                    کارآموزی ثبت نشده است.
                </div>
            ) : (
                <>
                    <div className="overflow-hidden rounded-xl border border-neutral-100">
                        <table className="w-full text-right">
                            <thead>
                                <tr className="bg-neutral-50">
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        نام
                                    </th>
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        کد ملی
                                    </th>
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        تماس
                                    </th>
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        پروانه
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((t: any) => (
                                    <tr
                                        key={t.id}
                                        className="border-t border-neutral-100 hover:bg-neutral-50/60"
                                    >
                                        <td className="px-3 py-2">
                                            <div className="flex items-center gap-2">
                                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-3xs font-bold text-indigo-700">
                                                    {t.firstName?.charAt(0) ?? "-"}
                                                </span>
                                                <span className="text-xs font-bold text-neutral-900 truncate">
                                                    {t.firstName} {t.lastName}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-3 py-2 text-3xs text-neutral-700 tabular-nums">
                                            {t.nationalCode}
                                        </td>
                                        <td className="px-3 py-2 text-3xs text-neutral-700 tabular-nums" dir="ltr">
                                            {t.phoneNumber}
                                        </td>
                                        <td className="px-3 py-2">
                                            <span
                                                className={cn(
                                                    "inline-flex rounded-full border px-2 py-0.5 text-3xs",
                                                    t.haveLicense
                                                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                                        : "border-neutral-200 bg-neutral-50 text-neutral-600"
                                                )}
                                            >
                                                {t.haveLicense ? "دارد" : "ندارد"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-3 flex items-center justify-center gap-2">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="rounded-lg border border-neutral-200 px-2 py-1 text-3xs disabled:opacity-40"
                            >
                                قبلی
                            </button>
                            <span className="text-3xs text-neutral-500">
                                {fa(page)} از {fa(totalPages)}
                            </span>
                            <button
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="rounded-lg border border-neutral-200 px-2 py-1 text-3xs disabled:opacity-40"
                            >
                                بعدی
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

/* ============================================================
   4) Supervisors Panel (لیست سرپرستان)
   ============================================================ */
function SupervisorsPanel() {
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 5;

    const { data, isLoading, isError } = useGetAllSupervisors({
        pageIndex: page,
        take: PAGE_SIZE,
    });

    const items = data?.data?.items ?? [];
    const total = data?.data?.totalCount ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    const isLegal = (nationalCode?: string) =>
        String(nationalCode ?? "").trim().length === 11;

    return (
        <div className="w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-blue-800" />
                    <h3 className="text-sm font-bold text-neutral-900">
                        آخرین سرپرستان
                    </h3>
                </div>
                <Link
                    href="/organization/supervisor"
                    className="flex items-center gap-1 text-2xs font-bold text-blue-700 hover:underline"
                >
                    <span>مشاهده همه</span>
                    <ChevronLeft size={14} />
                </Link>
            </div>

            {isLoading ? (
                <div className="py-8 text-center text-2xs text-neutral-500">
                    در حال بارگذاری...
                </div>
            ) : isError ? (
                <div className="py-8 text-center text-2xs text-red-600">
                    خطا در دریافت سرپرستان
                </div>
            ) : items.length === 0 ? (
                <div className="py-8 text-center text-2xs text-neutral-500">
                    سرپرستی ثبت نشده است.
                </div>
            ) : (
                <>
                    <div className="overflow-hidden rounded-xl border border-neutral-100">
                        <table className="w-full text-right">
                            <thead>
                                <tr className="bg-neutral-50">
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        نام
                                    </th>
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        نوع
                                    </th>
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        رشته
                                    </th>
                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                        ظرفیت
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((s: any) => {
                                    const legal = isLegal(s.nationalCode);
                                    const fields = (s.fieldList || "")
                                        .split(",")
                                        .map((f: string) => f.trim())
                                        .filter(Boolean);
                                    return (
                                        <tr
                                            key={s.id}
                                            className="border-t border-neutral-100 hover:bg-neutral-50/60"
                                        >
                                            <td className="px-3 py-2">
                                                <div className="flex items-center gap-2">
                                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-3xs font-bold text-indigo-700">
                                                        {legal ? (
                                                            <Building2 size={12} />
                                                        ) : (
                                                            s.fullName?.charAt(0) ?? "-"
                                                        )}
                                                    </span>
                                                    <span className="text-xs font-bold text-neutral-900 truncate max-w-[140px]">
                                                        {s.fullName}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-3 py-2">
                                                <span
                                                    className={cn(
                                                        "inline-flex rounded-full border px-2 py-0.5 text-3xs",
                                                        legal
                                                            ? "border-sky-200 bg-sky-50 text-sky-800"
                                                            : "border-neutral-200 bg-neutral-50 text-neutral-700"
                                                    )}
                                                >
                                                    {legal ? "حقوقی" : "حقیقی"}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2 text-3xs text-neutral-700">
                                                <span
                                                    className="block truncate max-w-[160px]"
                                                    title={fields.join(", ")}
                                                >
                                                    {fields[0] ?? "—"}
                                                    {fields.length > 1 && ` +${fields.length - 1}`}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2 text-3xs">
                                                <span className="font-bold text-neutral-900 tabular-nums">
                                                    {fa(s.traineeCapacity)}
                                                </span>
                                                <span className="text-neutral-500">
                                                    {" / "}
                                                    {fa(s.acceptanceCapacity)}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-3 flex items-center justify-center gap-2">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="rounded-lg border border-neutral-200 px-2 py-1 text-3xs disabled:opacity-40"
                            >
                                قبلی
                            </button>
                            <span className="text-3xs text-neutral-500">
                                {fa(page)} از {fa(totalPages)}
                            </span>
                            <button
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="rounded-lg border border-neutral-200 px-2 py-1 text-3xs disabled:opacity-40"
                            >
                                بعدی
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

/* ============================================================
   5) Requests Panel (درخواست‌های اخیر)
   ============================================================ */
function RequestsPanel() {
    const { data, isLoading, isError } = useGetTraineesForConfirm({
        pageIndex: 0,
        take: 5,
    });

    const items = Array.isArray(data?.data) ? data.data : [];
    const total = items.length;

    const statusBadge = (status: number, statusName?: string) => {
        const label = statusName || "—";
        const style =
            status === 1 || status === 2
                ? "border-amber-200 bg-amber-50 text-amber-800"
                : status === 3
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : status === 4
                ? "border-rose-200 bg-rose-50 text-rose-800"
                : "border-neutral-200 bg-neutral-50 text-neutral-700";
        return (
            <span
                className={cn(
                    "inline-flex rounded-full border px-2 py-0.5 text-3xs",
                    style
                )}
            >
                {label}
            </span>
        );
    };

    return (
        <div className="w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Eye size={16} className="text-blue-800" />
                    <h3 className="text-sm font-bold text-neutral-900">
                        درخواست‌های اخیر
                    </h3>
                    {total > 0 && (
                        <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-2xs text-neutral-600">
                            {fa(total)}
                        </span>
                    )}
                </div>
                <Link
                    href="/organization/interns-request"
                    className="flex items-center gap-1 text-2xs font-bold text-blue-700 hover:underline"
                >
                    <span>مشاهده همه</span>
                    <ChevronLeft size={14} />
                </Link>
            </div>

            {isLoading ? (
                <div className="py-8 text-center text-2xs text-neutral-500">
                    در حال بارگذاری...
                </div>
            ) : isError ? (
                <div className="py-8 text-center text-2xs text-red-600">
                    خطا در دریافت درخواست‌ها
                </div>
            ) : items.length === 0 ? (
                <div className="py-8 text-center text-2xs text-neutral-500">
                    درخواستی وجود ندارد.
                </div>
            ) : (
                <div className="overflow-hidden rounded-xl border border-neutral-100">
                    <table className="w-full text-right">
                        <thead>
                            <tr className="bg-neutral-50">
                                <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                    کارآموز
                                </th>
                                <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                    سرپرست
                                </th>
                                <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                    دوره
                                </th>
                                <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">
                                    وضعیت
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((r: any) => (
                                <tr
                                    key={r.id}
                                    className="border-t border-neutral-100 hover:bg-neutral-50/60"
                                >
                                    <td className="px-3 py-2 text-xs font-bold text-neutral-900 truncate max-w-[140px]">
                                        {r.traineeName}
                                    </td>
                                    <td className="px-3 py-2 text-3xs text-neutral-700 truncate max-w-[160px]">
                                        {r.supervisorName || "—"}
                                    </td>
                                    <td className="px-3 py-2 text-3xs text-neutral-700">
                                        {r.trainingCourse || "—"}
                                    </td>
                                    <td className="px-3 py-2">
                                        {statusBadge(r.status, r.statusName)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

/* ============================================================
   6) Page
   ============================================================ */
export default function OrganizationDashboardPage() {
    return (
        <div
            dir="rtl"
            className="w-full flex flex-col gap-4 px-0 sm:px-5 p-2 items-center justify-center"
        >
            <DashboardCards />

            {/* <div className="w-full flex flex-col lg:flex-row gap-4">
                <div className="w-full lg:w-1/2">
                    <TraineesPanel />
                </div>
                <div className="w-full lg:w-1/2">
                    <SupervisorsPanel />
                </div>
            </div>

            <div className="w-full">
                <RequestsPanel />
            </div> */}
        </div>
    );
}