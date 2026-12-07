// 'use client'
// import Table from "@/app/components/ui/Table";
// import { CircleCheck, CircleX } from "lucide-react";
// import { useMemo } from "react";
// import { useGetTraineesForConfirm } from "@/core/services/Expert/queris";
// import { useConfirmTrainee } from "@/core/services/Expert/mutate";
// import { mapApiToTraineeRow } from "@/core/services/Expert/mapper";

// const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

// // نگاشت status عددی به استایل و رنگ
// const HandelStatus = (status: number, statusName: string) => {
//     switch (status) {
//         case 1:
//             return (
//                 <div className="bg-orange-100 w-fit text-amber-950 px-2 py-0.5 text-2xs border border-orange-300 rounded-full">
//                     {statusName}
//                 </div>
//             );
//         case 2:
//             return (
//                 <div className="bg-sky-100 w-fit text-sky-900 px-2 py-0.5 text-2xs border border-sky-300 rounded-full">
//                     {statusName}
//                 </div>
//             );
//         case 3:
//             return (
//                 <div className="bg-primary-100 w-fit text-green-950 px-2 py-0.5 text-2xs border border-green-300 rounded-full">
//                     {statusName}
//                 </div>
//             );
//         case 4:
//             return (
//                 <div className="bg-red-100 w-fit text-red-800 px-2 py-0.5 text-2xs border border-red-300 rounded-full">
//                     {statusName}
//                 </div>
//             );
//         default:
//             return (
//                 <div className="bg-neutral-100 w-fit text-neutral-700 px-2 py-0.5 text-2xs border border-neutral-300 rounded-full">
//                     {statusName}
//                 </div>
//             );
//     }
// };

// export default function InternsRequest() {
//     const { data, isLoading, isError, refetch } = useGetTraineesForConfirm({
//         pageIndex: 0,
//         take: 20,
//     });

//     const confirmMutation = useConfirmTrainee();

//     const rows = useMemo(() => {
//         const items = data?.data ?? [];
//         return items.map(mapApiToTraineeRow);
//     }, [data]);

//     const handleConfirm = (row: any) => {
//         confirmMutation.mutate({
//             supervisorTraineeId: row.id,
//             description: "",
//             isConfirm: true,
//         }, {
//             onSuccess: () => {
//                 refetch();
//             }
//         });
//     };

//     const handleReject = (row: any) => {
//         confirmMutation.mutate({
//             supervisorTraineeId: row.id,
//             description: "",
//             isConfirm: false,
//         });
//     };

//     const ColsData = [
//         {
//             key: "traineeName",
//             label: "نام کارآموز",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//         },
//         {
//             key: "supervisorName",
//             label: "سرپرست",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//         },
//         {
//             key: "trainingCourse",
//             label: "دوره",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//         },
//         {
//             key: "duration",
//             label: "مدت (ماه)",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//             render: (row: any) => (
//                 <span className="text-neutral-700 text-2xs">
//                     {fa(row.duration)}
//                 </span>
//             ),
//         },
//         {
//             key: "startDate",
//             label: "تاریخ شروع",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//             render: (row: any) => (
//                 <span className="text-neutral-700 text-2xs">
//                     {row.startDate || "—"}
//                 </span>
//             ),
//         },
//         {
//             key: "status",
//             label: "وضعیت",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//             render: (row: any) => (
//                 <div className="w-full flex justify-center items-center">
//                     {HandelStatus(row.status, row.statusName)}
//                 </div>
//             ),
//         },
//         {
//             key: "Operation",
//             label: "عملیات",
//             className: "text-neutral-600 text-sm text-center",
//             width: "text-center",
//             render: (row: any) => (
//                 <div className="text-3xs flex justify-center items-center gap-2">
//                     {row.status === 1 || row.status === 2 ? (
//                         <>
//                             <div
//                                 onClick={() =>
//                                     !confirmMutation.isPending && handleConfirm(row)
//                                 }
//                                 className="flex justify-center items-center gap-1 p-2 text-2xs cursor-pointer rounded-lg bg-primary-600 text-white"
//                             >
//                                 <CircleCheck size={14} />
//                                 <span>تأیید</span>
//                             </div>
//                             <div
//                                 onClick={() =>
//                                     !confirmMutation.isPending && handleReject(row)
//                                 }
//                                 className="flex justify-center items-center gap-1 p-2 cursor-pointer border border-red-300 rounded-lg text-red-600 font-bold"
//                             >
//                                 <CircleX size={14} />
//                                 <span>رد</span>
//                             </div>
//                         </>
//                     ) : (
//                         <span className="text-neutral-400 text-2xs">—</span>
//                     )}
//                 </div>
//             ),
//         },
//     ];

//     if (isLoading)
//         return <div className="p-4 text-sm">در حال بارگذاری درخواست‌ها...</div>;
//     if (isError)
//         return (
//             <div className="p-4 text-sm text-red-600">
//                 خطا در دریافت درخواست‌ها
//             </div>
//         );

//     return (
//         <div className="sm:p-4">
//             <div className="w-full bg-input-50 border-r-4 text-input-900 border-input-500 text-2xs rounded-lg p-3 mb-5">
//                 <p>
//                     این درخواست‌ها پس از تأیید سرپرست کارآموز، به همراه اطلاعات
//                     کامل کارآموز و سرپرست به سازمان ارسال شده است. با تأیید نهایی
//                     سازمان، فرایند کارآموزی آغاز می‌گردد.
//                 </p>
//             </div>

//             <div className="w-full flex justify-center bg-white items-center flex-col gap-3 p-4 rounded-xl border border-neutral-300 mt-4">
//                 <div className="w-full text-right text-black font-bold text-xs mb-4">
//                     <p>درخواست‌های نهایی کارآموزی (ارسالی از سرپرستان)</p>
//                 </div>

//                 <div className="w-full text-nowrap">
//                     {rows.length === 0 ? (
//                         <p className="text-sm text-gray-500 text-center py-6">
//                             درخواستی یافت نشد.
//                         </p>
//                     ) : (
//                         <Table tableCol={ColsData} tableRow={rows} />
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }
'use client'
import Table from "@/app/components/ui/Table";
import { CircleCheck, CircleX, X, AlertTriangle } from "lucide-react";
import { useMemo, useState } from "react";
import { useGetTraineesForConfirm } from "@/core/services/Expert/queris";
import { useConfirmTrainee } from "@/core/services/Expert/mutate";
import { mapApiToTraineeRow } from "@/core/services/Expert/mapper";
import { Button } from "@/app/components/ui/Button";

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

/* ============================================================
   Confirm Modal
   ============================================================ */
interface ConfirmModalProps {
    isOpen: boolean;
    traineeName: string;
    loading: boolean;
    onClose: () => void;
    onConfirm: (description: string) => void;
}

function ConfirmModal({
    isOpen,
    traineeName,
    loading,
    onClose,
    onConfirm,
}: ConfirmModalProps) {
    const [description, setDescription] = useState("");

    if (!isOpen) return null;

    const handleClose = () => {
        if (loading) return;
        setDescription("");
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={handleClose}
        >
            <div
                dir="rtl"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white shadow-xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3">
                    <h2 className="text-sm font-bold text-neutral-900">
                        تأیید نهایی درخواست
                    </h2>
                    <button
                        onClick={handleClose}
                        disabled={loading}
                        className="rounded-lg p-1.5 hover:bg-neutral-100 disabled:opacity-50"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex flex-col gap-4 p-5">
                    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
                        <AlertTriangle
                            size={18}
                            className="mt-0.5 shrink-0 text-amber-700"
                        />
                        <div className="flex flex-col gap-1">
                            <p className="text-xs leading-6 text-amber-900">
                                با تأیید نهایی، فرایند کارآموزی برای{" "}
                                <b>{traineeName}</b> آغاز می‌شود.
                            </p>
                            <p className="text-3xs text-amber-700">
                                این عملیات پس از ثبت قابل بازگشت نیست.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-2xs font-semibold text-neutral-800">
                            توضیحات (اختیاری)
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            placeholder="مثلاً: مدارک بررسی شد، شروع کارآموزی تأیید می‌شود."
                            className="w-full resize-none rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs outline-none focus:border-blue-700"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-2 border-t border-neutral-200 px-5 py-3">
                    <Button
                        type="button"
                        variant="outline"
                        color="input"
                        size="xs"
                        rounded="lg"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        انصراف
                    </Button>
                    <Button
                        type="button"
                        variant="solid"
                        color="input"
                        size="xs"
                        rounded="lg"
                        leftIcon={<CircleCheck size={14} />}
                        onClick={() => onConfirm(description.trim())}
                        disabled={loading}
                    >
                        {loading ? "در حال تأیید..." : "تأیید نهایی"}
                    </Button>
                </div>
            </div>
        </div>
    );
}

/* ============================================================
   Page
   ============================================================ */
export default function InternsRequest() {
    const { data, isLoading, isError, refetch } = useGetTraineesForConfirm({
        pageIndex: 0,
        take: 20,
    });

    const confirmMutation = useConfirmTrainee();

    // state مودال تأیید
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [activeRow, setActiveRow] = useState<any>(null);

    const rows = useMemo(() => {
        const items = data?.data ?? [];
        return items.map(mapApiToTraineeRow);
    }, [data]);

    const handleConfirmClick = (row: any) => {
        setActiveRow(row);
        setConfirmOpen(true);
    };

    const handleConfirm = (description: string) => {
        if (!activeRow) return;
        confirmMutation.mutate(
            {
                supervisorTraineeId: activeRow.id,
                description,
                isConfirm: true,
            },
            {
                onSuccess: () => {
                    setConfirmOpen(false);
                    setActiveRow(null);
                    refetch();
                },
            }
        );
    };

    const handleReject = (row: any) => {
        confirmMutation.mutate(
            {
                supervisorTraineeId: row.id,
                description: "",
                isConfirm: false,
            },
            {
                onSuccess: () => {
                    refetch();
                },
            }
        );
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
                                    !confirmMutation.isPending &&
                                    handleConfirmClick(row)
                                }
                                className="flex justify-center items-center gap-1 p-2 text-2xs cursor-pointer rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition"
                            >
                                <CircleCheck size={14} />
                                <span>تأیید</span>
                            </div>
                            <div
                                onClick={() =>
                                    !confirmMutation.isPending &&
                                    handleReject(row)
                                }
                                className="flex justify-center items-center gap-1 p-2 cursor-pointer border border-red-300 rounded-lg text-red-600 font-bold hover:bg-red-50 transition"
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

            {/* مودال تأیید نهایی */}
            <ConfirmModal
                isOpen={confirmOpen}
                traineeName={activeRow?.traineeName ?? ""}
                loading={confirmMutation.isPending}
                onClose={() => {
                    setConfirmOpen(false);
                    setActiveRow(null);
                }}
                onConfirm={handleConfirm}
            />
        </div>
    );
}