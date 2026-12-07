"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/core/config/api";
import {
    useGetAllTraineeReports,
    useGetLegalInfo,
    useGetRealInfo,
} from "@/core/services/supervisor/queris";
import { isLegalSupervisor, isRealSupervisor } from "@/lib/supervisorType";
import { ReportsTable } from "./components/reportsTable";
import { ReportsFilters } from "./components/reportsFilters";
import { ReportDetailModal } from "./components/reportDetailModal";
import { FileText } from "lucide-react";

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

export default function SupervisorReportsPage() {
    /* ---------- ۱) CurrentUserInfo ---------- */
    const currentUserQuery = useQuery({
        queryKey: ["currentUserInfo"],
        queryFn: async () => {
            const res = await api.get("/User/CurrentUserInfo");
            return res.data;
        },
        staleTime: 0,
        retry: 1,
        refetchOnWindowFocus: false,
    });

    const currentUser = currentUserQuery.data?.data ?? null;
    const nationalCode = String(currentUser?.nationalCode ?? "").trim();
    const userId = currentUser?.id ?? "";

    const legal = isLegalSupervisor(nationalCode);
    const real = isRealSupervisor(nationalCode);
    const canFetch = currentUserQuery.isSuccess && (legal || real);

    /* ---------- ۲) گرفتن supervisorId ---------- */
    const legalQuery = useGetLegalInfo({ enabled: canFetch && legal });
    const realQuery = useGetRealInfo({ enabled: canFetch && real });

    const profile = legal ? legalQuery.data?.data : realQuery.data?.data;

    const supervisorId = Number(
        (profile as any)?.supervisorId ??
            (profile as any)?.fldMemberId ??
            (profile as any)?.id ??
            0
    );

    /* ---------- ۳) فیلترها ---------- */
    const [filters, setFilters] = useState({
        firstName: "",
        lastName: "",
        requestNo: "",
        month: "",
        status: "",
    });

    /* ---------- ۴) گرفتن گزارش‌ها ---------- */
    const { data, isLoading, isError, refetch } = useGetAllTraineeReports({
        SupervisorId: supervisorId || undefined,
        UserId: !supervisorId && userId ? userId : undefined,
        FirstName: filters.firstName || undefined,
        LastName: filters.lastName || undefined,
        RequestNo: filters.requestNo || undefined,
        Month: filters.month ? Number(filters.month) : undefined,
        Status: filters.status ? Number(filters.status) : undefined,
        PageIndex: 1,
        Take: 100,
    });

    const reports = data?.data ?? [];

    /* ---------- ۵) انتخاب گزارش برای مودال ---------- */
    const [activeReport, setActiveReport] = useState<any>(null);

    /* ---------- Loading ---------- */
    if (currentUserQuery.isLoading) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
                در حال دریافت اطلاعات کاربر...
            </div>
        );
    }

    if (currentUserQuery.isError || !currentUser) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                خطا در دریافت اطلاعات کاربر
            </div>
        );
    }

    if (!canFetch) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                کد ملی شما نامعتبر است (باید ۱۰ یا ۱۱ رقم باشد).
            </div>
        );
    }

  

    return (
        <div dir="rtl" className="w-full flex flex-col gap-4 px-4 py-4">
            <ReportsFilters
                filters={filters}
                onFiltersChange={setFilters}
                total={reports.length}
            />

            {isLoading ? (
                <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                    در حال بارگذاری گزارش‌ها...
                </div>
            ) : isError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center text-sm text-red-600">
                    خطا در دریافت گزارش‌ها
                </div>
            ) : reports.length === 0 ? (
                <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                    گزارشی یافت نشد.
                </div>
            ) : (
                <ReportsTable
                    reports={reports}
                    onRowClick={(r) => setActiveReport(r)}
                />
            )}

            {activeReport && (
                <ReportDetailModal
                    isOpen={!!activeReport}
                    report={activeReport}
                    onClose={() => setActiveReport(null)}
                    refetch={refetch}
                />
            )}
        </div>
    );
}