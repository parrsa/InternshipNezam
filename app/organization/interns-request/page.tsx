'use client'
import Table from "@/app/components/ui/Table";
import { CircleCheck, CircleX } from "lucide-react";
import { useMemo } from "react";
import { useGetTraineesForConfirm } from "@/core/services/Expert/queris";
import { useConfirmTrainee } from "@/core/services/Expert/mutate";
import { mapApiToTraineeRow } from "@/core/services/Expert/mapper";

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

// نگاشت status عددی به استایل و رنگ
const HandelStatus = (status: number, statusName: string) => {
    switch (status) {
        case 1:
            return (
                <div className="bg-orange-100 w-fit text-amber-950 px-2 py-0.5 text-2xs border border-orange-300 rounded-full">
                    {statusName}
                </div>
            );
        case 2:
            return (
                <div className="bg-sky-100 w-fit text-sky-900 px-2 py-0.5 text-2xs border border-sky-300 rounded-full">
                    {statusName}
                </div>
            );
        case 3:
            return (
                <div className="bg-primary-100 w-fit text-green-950 px-2 py-0.5 text-2xs border border-green-300 rounded-full">
                    {statusName}
                </div>
            );
        case 4:
            return (
                <div className="bg-red-100 w-fit text-red-800 px-2 py-0.5 text-2xs border border-red-300 rounded-full">
                    {statusName}
                </div>
            );
        default:
            return (
                <div className="bg-neutral-100 w-fit text-neutral-700 px-2 py-0.5 text-2xs border border-neutral-300 rounded-full">
                    {statusName}
                </div>
            );
    }
};

export default function InternsRequest() {
    const { data, isLoading, isError, refetch } = useGetTraineesForConfirm({
        pageIndex: 0,
        take: 20,
    });

    const confirmMutation = useConfirmTrainee();

    const rows = useMemo(() => {
        const items = data?.data ?? [];
        return items.map(mapApiToTraineeRow);
    }, [data]);

    const handleConfirm = (row: any) => {
        confirmMutation.mutate({
            supervisorTraineeId: row.id,
            description: "",
            isConfirm: true,
        }, {
            onSuccess: () => {
                refetch();
            }
        });
    };

    const handleReject = (row: any) => {
        confirmMutation.mutate({
            supervisorTraineeId: row.id,
            description: "",
            isConfirm: false,
        });
    };

    const ColsData = [
        {
            key: "traineeName",
            label: "نام کارآموز",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
        },
        {
            key: "supervisorName",
            label: "سرپرست",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
        },
        {
            key: "trainingCourse",
            label: "دوره",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
        },
        {
            key: "duration",
            label: "مدت (ماه)",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
            render: (row: any) => (
                <span className="text-neutral-700 text-2xs">
                    {fa(row.duration)}
                </span>
            ),
        },
        {
            key: "startDate",
            label: "تاریخ شروع",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
            render: (row: any) => (
                <span className="text-neutral-700 text-2xs">
                    {row.startDate || "—"}
                </span>
            ),
        },
        {
            key: "status",
            label: "وضعیت",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
            render: (row: any) => (
                <div className="w-full flex justify-center items-center">
                    {HandelStatus(row.status, row.statusName)}
                </div>
            ),
        },
        {
            key: "Operation",
            label: "عملیات",
            className: "text-neutral-600 text-sm text-center",
            width: "text-center",
            render: (row: any) => (
                <div className="text-3xs flex justify-center items-center gap-2">
                    {row.status === 1 || row.status === 2 ? (
                        <>
                            <div
                                onClick={() =>
                                    !confirmMutation.isPending && handleConfirm(row)
                                }
                                className="flex justify-center items-center gap-1 p-2 text-2xs cursor-pointer rounded-lg bg-primary-600 text-white"
                            >
                                <CircleCheck size={14} />
                                <span>تأیید</span>
                            </div>
                            <div
                                onClick={() =>
                                    !confirmMutation.isPending && handleReject(row)
                                }
                                className="flex justify-center items-center gap-1 p-2 cursor-pointer border border-red-300 rounded-lg text-red-600 font-bold"
                            >
                                <CircleX size={14} />
                                <span>رد</span>
                            </div>
                        </>
                    ) : (
                        <span className="text-neutral-400 text-2xs">—</span>
                    )}
                </div>
            ),
        },
    ];

    if (isLoading)
        return <div className="p-4 text-sm">در حال بارگذاری درخواست‌ها...</div>;
    if (isError)
        return (
            <div className="p-4 text-sm text-red-600">
                خطا در دریافت درخواست‌ها
            </div>
        );

    return (
        <div className="sm:p-4">
            <div className="w-full bg-input-50 border-r-4 text-input-900 border-input-500 text-2xs rounded-lg p-3 mb-5">
                <p>
                    این درخواست‌ها پس از تأیید سرپرست کارآموز، به همراه اطلاعات
                    کامل کارآموز و سرپرست به سازمان ارسال شده است. با تأیید نهایی
                    سازمان، فرایند کارآموزی آغاز می‌گردد.
                </p>
            </div>

            <div className="w-full flex justify-center bg-white items-center flex-col gap-3 p-4 rounded-xl border border-neutral-300 mt-4">
                <div className="w-full text-right text-black font-bold text-xs mb-4">
                    <p>درخواست‌های نهایی کارآموزی (ارسالی از سرپرستان)</p>
                </div>

                <div className="w-full text-nowrap">
                    {rows.length === 0 ? (
                        <p className="text-sm text-gray-500 text-center py-6">
                            درخواستی یافت نشد.
                        </p>
                    ) : (
                        <Table tableCol={ColsData} tableRow={rows} />
                    )}
                </div>
            </div>
        </div>
    );
}