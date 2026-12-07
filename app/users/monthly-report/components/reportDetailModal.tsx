// "use client";

// import { useState } from "react";
// import { X, Download, FileText, Send, Pencil } from "lucide-react";
// import { Button } from "@/app/components/ui/Button";
// import { useSendReportToSupervisor } from "@/core/services/Trainee/mutate";
// import { DownloadReportUrl } from "@/core/services/Trainee/api";
// import { toFa, getStatusStyle } from "@/lib/monthUtils";
// import { cn } from "@/lib/cn";

// interface ReportDetailModalProps {
//     isOpen: boolean;
//     onClose: () => void;

//     refetch?: any
//     report: {
//         id: number;
//         description: string;
//         fileName: string | null;
//         skillStatement: string;
//         legalStatement: string;
//         workingTime: number;
//         // اختیاری:
//         statusTitle?: string;
//         monthTitle?: string;
//         createDate?: string;
//     } | null;
//     onEdit?: (report: any) => void;
//     onSent?: () => void;
// }

// const Field = ({ label, value }: { label: string; value?: string }) => (
//     <div className="flex flex-col gap-1">
//         <span className="text-2xs text-neutral-500">{label}</span>
//         <span className="text-sm text-neutral-900 whitespace-pre-wrap">
//             {value?.trim() || "—"}
//         </span>
//     </div>
// );

// export function ReportDetailModal({
//     isOpen,
//     onClose,
//     report,
//     refetch,
//     onEdit,
//     onSent,
// }: ReportDetailModalProps) {
//     const [sendDescription, setSendDescription] = useState("");
//     const sendMutation = useSendReportToSupervisor();

//     if (!isOpen || !report) return null;

//     const handleDownload = () => {
//         if (!report.fileName) return;
//         window.open(DownloadReportUrl(report.fileName), "_blank");
//     };

//     const handleSend = () => {
//         sendMutation.mutate(
//             {
//                 traineeReportId: report.id,
//                 status: 1,
//                 description: sendDescription,
//             },
//             {
//                 onSuccess: () => {
//                     setSendDescription("");
//                     onSent?.();
//                     onClose();
//                     refetch();
//                 },
//             }
//         );
//     };

//     return (
//         <div
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
//             onClick={onClose}
//         >
//             <div
//                 className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
//                 onClick={(e) => e.stopPropagation()}
//                 dir="rtl"
//             >
//                 {/* Header */}
//                 <div className="flex items-start justify-between border-b border-neutral-200 px-6 py-4">
//                     <div className="flex flex-col gap-1">
//                         <div className="flex items-center gap-2">
//                             <h2 className="text-sm font-bold text-neutral-900">
//                                 جزئیات گزارش
//                             </h2>
//                             {report.statusTitle && (
//                                 <span
//                                     className={cn(
//                                         "inline-flex rounded-full border px-2 py-0.5 text-2xs font-medium",
//                                         getStatusStyle(report.statusTitle)
//                                     )}
//                                 >
//                                     {report.statusTitle}
//                                 </span>
//                             )}
//                         </div>
//                         {(report.monthTitle || report.createDate) && (
//                             <p className="text-2xs text-neutral-500">
//                                 {report.monthTitle} — {toFa(report.createDate || "")}
//                             </p>
//                         )}
//                     </div>
//                     <button
//                         onClick={onClose}
//                         className="rounded-lg p-1.5 hover:bg-neutral-100"
//                     >
//                         <X size={18} />
//                     </button>
//                 </div>

//                 {/* Body */}
//                 <div className="flex flex-col gap-5 p-6">
//                     <Field label="توضیحات" value={report.description} />
//                     <Field label="شرح مهارت‌ها" value={report.skillStatement} />
//                     <Field label="شرح قانونی" value={report.legalStatement} />

//                     <div className="grid grid-cols-2 gap-4">
//                         <div className="flex flex-col gap-1">
//                             <span className="text-2xs text-neutral-500">ساعت کاری</span>
//                             <span className="text-sm text-neutral-900">
//                                 {toFa(report.workingTime ?? 0)}
//                             </span>
//                         </div>
//                         <div className="flex flex-col gap-1">
//                             <span className="text-2xs text-neutral-500">فایل پیوست</span>
//                             {report.fileName ? (
//                                 <button
//                                     onClick={handleDownload}
//                                     className="inline-flex w-fit items-center gap-1.5 text-xs text-blue-700 hover:underline"
//                                 >
//                                     <FileText size={14} />
//                                     <span className="truncate">{report.fileName}</span>
//                                     <Download size={14} />
//                                 </button>
//                             ) : (
//                                 <span className="text-sm text-neutral-400">—</span>
//                             )}
//                         </div>
//                     </div>

//                     {/* ارسال به سرپرست */}
//                     <div className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4">
//                         <span className="text-xs font-medium text-amber-900">
//                             ارسال به سرپرست
//                         </span>
//                         <textarea
//                             value={sendDescription}
//                             onChange={(e) => setSendDescription(e.target.value)}
//                             rows={2}
//                             placeholder="توضیحات برای سرپرست (اختیاری)..."
//                             className="w-full rounded-lg border border-amber-200 bg-white p-2 text-xs outline-none focus:border-amber-400"
//                         />
//                         <Button
//                             variant="solid"
//                             color="input"
//                             size="xs"
//                             rounded="lg"
//                             leftIcon={<Send size={14} />}
//                             onClick={handleSend}
//                             disabled={sendMutation.isPending}
//                             className="self-end"
//                         >
//                             {sendMutation.isPending
//                                 ? "در حال ارسال..."
//                                 : "ارسال به سرپرست"}
//                         </Button>
//                     </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="flex items-center justify-between gap-2 border-t border-neutral-200 px-6 py-4">
//                     <div className="flex items-center gap-2">
//                         {onEdit && (
//                             <Button
//                                 variant="outline"
//                                 color="input"
//                                 size="xs"
//                                 rounded="lg"
//                                 leftIcon={<Pencil size={14} />}
//                                 onClick={() => onEdit(report)}
//                             >
//                                 ویرایش
//                             </Button>
//                         )}
//                     </div>
//                     <Button
//                         variant="outline"
//                         color="input"
//                         size="xs"
//                         rounded="lg"
//                         onClick={onClose}
//                     >
//                         بستن
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     );
// }
"use client";

import { useState } from "react";
import { X, Download, FileText, Send, Pencil } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { useSendReportToSupervisor } from "@/core/services/Trainee/mutate";
import { DownloadReport } from "@/core/services/Trainee/api";
import { toFa, getStatusStyle } from "@/lib/monthUtils";
import { cn } from "@/lib/cn";
import { toastify } from "@/app/components/ui/Toasts";

interface ReportDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    refetch?: any;
    report: {
        id: number;
        description: string;
        fileName: string | null;
        skillStatement: string;
        legalStatement: string;
        workingTime: number;
        statusTitle?: string;
        monthTitle?: string;
        createDate?: string;
    } | null;
    onEdit?: (report: any) => void;
    onSent?: () => void;
}

const Field = ({ label, value }: { label: string; value?: string }) => (
    <div className="flex flex-col gap-1">
        <span className="text-2xs text-neutral-500">{label}</span>
        <span className="text-sm text-neutral-900 whitespace-pre-wrap">
            {value?.trim() || "—"}
        </span>
    </div>
);

export function ReportDetailModal({
    isOpen,
    onClose,
    report,
    refetch,
    onEdit,
    onSent,
}: ReportDetailModalProps) {
    const [sendDescription, setSendDescription] = useState("");
    const [downloading, setDownloading] = useState(false);
    const sendMutation = useSendReportToSupervisor();

    if (!isOpen || !report) return null;

    const handleDownload = async () => {
        if (!report.fileName) return;
        setDownloading(true);
        try {
            const blob = await DownloadReport(report.id);
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = report.fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch {
            toastify("error", "خطا در دانلود فایل");
        } finally {
            setDownloading(false);
        }
    };

    const handleSend = () => {
        sendMutation.mutate(
            {
                traineeReportId: report.id,
                status: 1,
                description: sendDescription,
            },
            {
                onSuccess: () => {
                    setSendDescription("");
                    onSent?.();
                    onClose();
                    refetch?.();
                },
            }
        );
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
                dir="rtl"
            >
                {/* Header */}
                <div className="flex items-start justify-between border-b border-neutral-200 px-6 py-4">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <h2 className="text-sm font-bold text-neutral-900">
                                جزئیات گزارش
                            </h2>
                            {report.statusTitle && (
                                <span
                                    className={cn(
                                        "inline-flex rounded-full border px-2 py-0.5 text-2xs font-medium",
                                        getStatusStyle(report.statusTitle)
                                    )}
                                >
                                    {report.statusTitle}
                                </span>
                            )}
                        </div>
                        {(report.monthTitle || report.createDate) && (
                            <p className="text-2xs text-neutral-500">
                                {report.monthTitle} — {toFa(report.createDate || "")}
                            </p>
                        )}
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 hover:bg-neutral-100"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex flex-col gap-5 p-6">
                    <Field label="توضیحات" value={report.description} />
                    <Field label="شرح مهارت‌ها" value={report.skillStatement} />
                    <Field label="شرح قانونی" value={report.legalStatement} />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-2xs text-neutral-500">
                                ساعت کاری
                            </span>
                            <span className="text-sm text-neutral-900">
                                {toFa(report.workingTime ?? 0)}
                            </span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-2xs text-neutral-500">
                                فایل پیوست
                            </span>
                            {report.fileName ? (
                                <button
                                    onClick={handleDownload}
                                    disabled={downloading}
                                    className="inline-flex w-fit items-center gap-1.5 text-xs text-blue-700 hover:underline disabled:opacity-50"
                                >
                                    <FileText size={14} />
                                    <span className="truncate">
                                        {downloading ? "در حال دانلود..." : report.fileName}
                                    </span>
                                    <Download size={14} />
                                </button>
                            ) : (
                                <span className="text-sm text-neutral-400">—</span>
                            )}
                        </div>
                    </div>

                    {/* ارسال به سرپرست */}
                    <div className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4">
                        <span className="text-xs font-medium text-amber-900">
                            ارسال به سرپرست
                        </span>
                        <textarea
                            value={sendDescription}
                            onChange={(e) => setSendDescription(e.target.value)}
                            rows={2}
                            placeholder="توضیحات برای سرپرست (اختیاری)..."
                            className="w-full rounded-lg border border-amber-200 bg-white p-2 text-xs outline-none focus:border-amber-400"
                        />
                        <Button
                            variant="solid"
                            color="input"
                            size="xs"
                            rounded="lg"
                            leftIcon={<Send size={14} />}
                            onClick={handleSend}
                            disabled={sendMutation.isPending}
                            className="self-end"
                        >
                            {sendMutation.isPending
                                ? "در حال ارسال..."
                                : "ارسال به سرپرست"}
                        </Button>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-2 border-t border-neutral-200 px-6 py-4">
                    <div className="flex items-center gap-2">
                        {onEdit && (
                            <Button
                                variant="outline"
                                color="input"
                                size="xs"
                                rounded="lg"
                                leftIcon={<Pencil size={14} />}
                                onClick={() => onEdit(report)}
                            >
                                ویرایش
                            </Button>
                        )}
                    </div>
                    <Button
                        variant="outline"
                        color="input"
                        size="xs"
                        rounded="lg"
                        onClick={onClose}
                    >
                        بستن
                    </Button>
                </div>
            </div>
        </div>
    );
}