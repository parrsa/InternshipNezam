"use client";

import { useAuthContext } from "@/core/provider/Auth";
import { useGetInfoTrainee, useGetReports } from "@/core/services/Trainee/queris";
import MonthlyTable from "./components/monthlyTable";
import MonthlyCards from "./components/monthlyCards";

function MonthlyPage() {
    const { data: info, isLoading: Loading } = useGetInfoTrainee();
    const traineeId = Number(info?.data?.id);

    const { data, isLoading, isError , refetch } = useGetReports(traineeId);

    const reports = data?.data ?? [];

    if (isLoading) {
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
            <MonthlyTable  refetch={refetch} reports={reports} traineeId={traineeId} />
        </div>
    );
}

export default MonthlyPage;