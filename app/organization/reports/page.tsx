"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import { useGetTraineeReports } from "@/core/services/Expert/queris";
import { ReportsFilters } from "./components/reportsFilters";
import { ReportsTable } from "./components/reportsTable";
import { ReportDetailModal } from "./components/reportDetailModal";

export default function OrganizationReportsPage() {
    const [filters, setFilters] = useState({
        traineeName: "",
        supervisorName: "",
        month: "",
        status: "",
    });

    const { data, isLoading, isError, refetch } = useGetTraineeReports({
        TraineeName: filters.traineeName || undefined,
        SupervisorName: filters.supervisorName || undefined,
        Month: filters.month ? Number(filters.month) : undefined,
        Status: filters.status ? Number(filters.status) : undefined,
        PageIndex: 1,
        Take: 100,
    });

    const reports = data?.data ?? [];

    const [activeReport, setActiveReport] = useState<any>(null);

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