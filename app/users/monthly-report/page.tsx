"use client";

import { useAuthContext } from "@/core/provider/Auth";
import {
    useGetInfoTrainee,
    useGetReports,
} from "@/core/services/Trainee/queris";
import MonthlyTable from "./components/monthlyTable";
import MonthlyCards from "./components/monthlyCards";

function MonthlyPage() {
    const { data: info, isLoading: infoLoading } = useGetInfoTrainee();
    const traineeId = Number(info?.data?.id);
    // گرفتن نام سرپرست از GetInfoTrainee
    // ⚠️ اسم فیلد رو با دیتای واقعی چک کن (supervisorName یا supervisorFullName یا ...)
    const supervisorName =
        (info?.data as any)?.supervisorName ||
        (info?.data as any)?.supervisorFullName ||
        "";

    const {
        data,
        isLoading,
        isError,
        refetch,
    } = useGetReports(traineeId);

    const reports = data?.data ?? [];

    if (infoLoading || isLoading) {
        return (
            <div className="w-full flex flex-col gap-3 px-5 p-2 items-center justify-center">
                <div className="py-20 text-sm text-neutral-500">
                    در حال بارگذاری گزارش‌ها...
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="w-full flex flex-col gap-3 px-5 p-2 items-center justify-center">
                <div className="py-20 text-sm text-red-600">
                    خطا در دریافت گزارش‌ها
                </div>
            </div>
        );
    }

    return (
        <div className="w-full flex flex-col gap-3 px-5 p-2 items-center justify-center">
            <MonthlyCards reports={reports} />
            <MonthlyTable
                refetch={refetch}
                reports={reports}
                traineeId={traineeId}
                supervisorName={supervisorName}
            />
        </div>
    );
}

export default MonthlyPage;