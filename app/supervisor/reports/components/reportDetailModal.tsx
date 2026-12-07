// "use client";

// import { useState } from "react";
// import { X, Download, FileText, CheckCircle2, RotateCcw } from "lucide-react";
// import { Button } from "@/app/components/ui/Button";
// import { useConfirmTraineeReport } from "@/core/services/supervisor/mutation";
// import { DownloadReport } from "@/core/services/Trainee/api";
// import { getStatusConfig, statusFromTitle } from "@/lib/reportStatus";
// import { cn } from "@/lib/cn";
// import { toastify } from "@/app/components/ui/Toasts";

// const fa = (n: number | string) =>
//     new Intl.NumberFormat("fa-IR").format(Number(n) || 0);

// interface Props {
//     isOpen: boolean;
//     report: any;
//     onClose: () => void;
//     refetch?: () => void;
// }

// const Field = ({ label, value }: { label: string; value?: string | number }) => (
//     <div className="flex flex-col gap-1">
//         <span className="text-2xs text-neutral-500">{label}</span>
//         <span className="text-sm text-neutral-900 whitespace-pre-wrap">
//             {value ?? "—"}
//         </span>
//     </div>
// );

// export function ReportDetailModal({ isOpen, report, onClose, refetch }: Props) {
//     const [description, setDescription] = useState("");
//     const [downloading, setDownloading] = useState(false);
//     const [action, setAction] = useState<"approve" | "revision" | null>(null);

//     const mutation = useConfirmTraineeReport();

//     if (!isOpen || !report) return null;

//     const statusNum = statusFromTitle(report.statusTitle);
//     const statusConf = getStatusConfig(statusNum);
//     const canAct = statusNum === 1; // فقط در انتظار بررسی

//     /* ---------- دانلود فایل ---------- */
//     const handleDownload = async () => {
//         if (!report.fileName) return;
//         setDownloading(true);
//         try {
//             const blob = await DownloadReport(report.id);
//             const url = URL.createObjectURL(blob);
//             const link = document.createElement("a");
//             link.href = url;
//             link.download = report.fileName;
//             document.body.appendChild(link);
//             link.click();
//             document.body.removeChild(link);
//             URL.revokeObjectURL(url);
//         } catch {
//             toastify("error", "خطا در دانلود فایل");
//         } finally {
//             setDownloading(false);
//         }
//     };

//     /* ---------- تأیید / نیازمند اصلاح ---------- */
//     const handleConfirm = (newStatus: number, actionType: "approve" | "revision") => {
//         setAction(actionType);
//         mutation.mutate(
//             {
//                 traineeReportId: report.id,
//                 status: newStatus,
//                 description: description.trim(),
//             },
//             {
//                 onSuccess: () => {
//                     setAction(null);
//                     setDescription("");
//                     refetch?.();
//                     onClose();
//                 },
//                 onError: () => setAction(null),
//             }
//         );
//     };

//     return (
//         <div
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
//             onClick={onClose}
//         >
//             <div
//                 dir="rtl"
//                 onClick={(e) => e.stopPropagation()}
//                 className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
//             >
//                 {/* Header */}
//                 <div className="sticky top-0 flex items-start justify-between border-b border-neutral-200 bg-white px-6 py-4">
//                     <div className="flex flex-col gap-1">
//                         <div className="flex items-center gap-2">
//                             <h2 className="text-sm font-bold text-neutral-900">
//                                 جزئیات گزارش
//                             </h2>
//                             <span
//                                 className={cn(
//                                     "inline-flex rounded-full border px-2 py-0.5 text-2xs font-medium",
//                                     statusConf.className
//                                 )}
//                             >
//                                 {report.statusTitle || statusConf.label}
//                             </span>
//                         </div>
//                         <p className="text-2xs text-neutral-500">
//                             {report.monthTitle} — {fa(report.createDate)}
//                         </p>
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
//                     <div className="grid grid-cols-2 gap-4">
//                         <Field
//                             label="کارآموز"
//                             value={`${report.firstName} ${report.lastName}`}
//                         />
//                         <Field label="کد درخواست" value={report.requestNo} />
//                         <Field label="رشته" value={report.field} />
//                         <Field label="صلاحیت" value={report.competence} />
//                         <Field
//                             label="ساعت کاری"
//                             value={fa(report.workingTime ?? 0)}
//                         />
//                         <Field label="کد گزارش" value={report.reportCode} />
//                     </div>

//                     {/* فایل */}
//                     {report.fileName && (
//                         <div className="flex flex-col gap-2">
//                             <span className="text-2xs text-neutral-500">
//                                 فایل پیوست
//                             </span>
//                             <div className="flex items-center justify-between rounded-xl border border-neutral-200 p-3">
//                                 <div className="flex items-center gap-2">
//                                     <FileText size={18} className="text-neutral-600" />
//                                     <span className="text-xs text-neutral-900 truncate">
//                                         {report.fileName}
//                                     </span>
//                                 </div>
//                                 <Button
//                                     leftIcon={<Download size={14} />}
//                                     size="xs"
//                                     variant="outline"
//                                     onClick={handleDownload}
//                                     disabled={downloading}
//                                     className="h-8 rounded-lg border-gray-200 bg-amber-50/40 px-3 text-2xs font-bold text-neutral-900 hover:bg-amber-50"
//                                 >
//                                     {downloading ? "..." : "دانلود"}
//                                 </Button>
//                             </div>
//                         </div>
//                     )}

//                     {/* ارسال به سرپرست — فقط اگه در انتظار بررسی */}
//                     {canAct && (
//                         <div className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4">
//                             <span className="text-xs font-medium text-amber-900">
//                                 بررسی گزارش
//                             </span>
//                             <textarea
//                                 value={description}
//                                 onChange={(e) => setDescription(e.target.value)}
//                                 rows={3}
//                                 placeholder="توضیحات برای کارآموز (اختیاری)..."
//                                 className="w-full rounded-lg border border-amber-200 bg-white p-2 text-xs outline-none focus:border-amber-400"
//                             />
//                         </div>
//                     )}
//                 </div>

//                 {/* Footer */}
//                 <div className="sticky bottom-0 flex items-center justify-between gap-2 border-t border-neutral-200 bg-white px-6 py-4">
//                     {canAct ? (
//                         <div className="flex items-center gap-2">
//                             <Button
//                                 variant="solid"
//                                 color="input"
//                                 size="xs"
//                                 rounded="lg"
//                                 leftIcon={<CheckCircle2 size={14} />}
//                                 onClick={() => handleConfirm(3, "approve")}
//                                 disabled={mutation.isPending}
//                             >
//                                 {mutation.isPending && action === "approve"
//                                     ? "در حال تأیید..."
//                                     : "تأیید گزارش"}
//                             </Button>
//                             <Button
//                                 variant="outline"
//                                 color="input"
//                                 size="xs"
//                                 rounded="lg"
//                                 leftIcon={<RotateCcw size={14} />}
//                                 onClick={() => handleConfirm(2, "revision")}
//                                 disabled={mutation.isPending}
//                                 className="border-amber-300 text-amber-700 hover:bg-amber-50"
//                             >
//                                 {mutation.isPending && action === "revision"
//                                     ? "در حال ثبت..."
//                                     : "نیازمند اصلاح"}
//                             </Button>
//                         </div>
//                     ) : (
//                         <div />
//                     )}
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
import { X, Download, FileText, CheckCircle2, RotateCcw, FileEdit } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { useConfirmTraineeReport } from "@/core/services/supervisor/mutation";
import { DownloadReport } from "@/core/services/Trainee/api";
import { getStatusConfig, statusFromTitle, REPORT_STATUS } from "@/lib/reportStatus";
import { cn } from "@/lib/cn";
import { toastify } from "@/app/components/ui/Toasts";

const fa = (n: number | string) =>
    new Intl.NumberFormat("fa-IR").format(Number(n) || 0);

interface Props {
    isOpen: boolean;
    report: any;
    onClose: () => void;
    refetch?: () => void;
}

const Field = ({ label, value }: { label: string; value?: string | number }) => (
    <div className="flex flex-col gap-1">
        <span className="text-2xs text-neutral-500">{label}</span>
        <span className="text-sm text-neutral-900 whitespace-pre-wrap">
            {value ?? "—"}
        </span>
    </div>
);

export function ReportDetailModal({ isOpen, report, onClose, refetch }: Props) {
    const [description, setDescription] = useState("");
    const [downloading, setDownloading] = useState(false);
    const [action, setAction] = useState<number | null>(null);

    const mutation = useConfirmTraineeReport();

    if (!isOpen || !report) return null;

    const statusNum = statusFromTitle(report.statusTitle);
    const statusConf = getStatusConfig(statusNum);

    /* ---------- دانلود ---------- */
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

    /* ---------- تغییر وضعیت ---------- */
    const handleChangeStatus = (newStatus: number) => {
        setAction(newStatus);
        mutation.mutate(
            {
                traineeReportId: report.id,
                status: newStatus,
                description: description.trim(),
            },
            {
                onSuccess: () => {
                    setAction(null);
                    setDescription("");
                    refetch?.();
                    onClose();
                },
                onError: () => setAction(null),
            }
        );
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                dir="rtl"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
            >
                {/* Header */}
                <div className="sticky top-0 flex items-start justify-between border-b border-neutral-200 bg-white px-6 py-4">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                            <h2 className="text-sm font-bold text-neutral-900">
                                جزئیات گزارش
                            </h2>
                            <span
                                className={cn(
                                    "inline-flex rounded-full border px-2 py-0.5 text-2xs font-medium",
                                    statusConf.className
                                )}
                            >
                                {report.statusTitle || statusConf.label}
                            </span>
                        </div>
                        <p className="text-2xs text-neutral-500">
                            {report.monthTitle} — {fa(report.createDate)}
                        </p>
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
                    <div className="grid grid-cols-2 gap-4">
                        <Field label="کارآموز" value={`${report.firstName} ${report.lastName}`} />
                        <Field label="کد درخواست" value={report.requestNo} />
                        <Field label="رشته" value={report.field} />
                        <Field label="صلاحیت" value={report.competence} />
                        <Field label="ساعت کاری" value={fa(report.workingTime ?? 0)} />
                        <Field label="کد گزارش" value={report.reportCode} />
                    </div>

                    {/* فایل */}
                    {report.fileName && (
                        <div className="flex flex-col gap-2">
                            <span className="text-2xs text-neutral-500">فایل پیوست</span>
                            <div className="flex items-center justify-between rounded-xl border border-neutral-200 p-3">
                                <div className="flex items-center gap-2">
                                    <FileText size={18} className="text-neutral-600" />
                                    <span className="text-xs text-neutral-900 truncate">
                                        {report.fileName}
                                    </span>
                                </div>
                                <Button
                                    leftIcon={<Download size={14} />}
                                    size="xs"
                                    variant="outline"
                                    onClick={handleDownload}
                                    disabled={downloading}
                                    className="h-8 rounded-lg border-gray-200 bg-amber-50/40 px-3 text-2xs font-bold text-neutral-900 hover:bg-amber-50"
                                >
                                    {downloading ? "..." : "دانلود"}
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* توضیحات */}
                    <div className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                        <span className="text-xs font-medium text-neutral-900">
                            توضیحات (برای تغییر وضعیت)
                        </span>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            placeholder="توضیحات برای کارآموز (اختیاری)..."
                            className="w-full rounded-lg border border-neutral-200 bg-white p-2 text-xs outline-none focus:border-blue-400"
                        />
                    </div>
                </div>

                {/* Footer — همه دکمه‌ها */}
                <div className="sticky bottom-0 flex flex-col gap-2 border-t border-neutral-200 bg-white px-6 py-4">
                    <span className="text-2xs text-neutral-500">
                        تغییر وضعیت گزارش:
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                        {/* تأیید */}
                        {statusNum !== 3 && (
                            <Button
                                variant="solid"
                                color="input"
                                size="xs"
                                rounded="lg"
                                leftIcon={<CheckCircle2 size={14} />}
                                onClick={() => handleChangeStatus(3)}
                                disabled={mutation.isPending}
                                className="bg-emerald-600 hover:bg-emerald-700"
                            >
                                {mutation.isPending && action === 3
                                    ? "در حال تأیید..."
                                    : "تأیید شده"}
                            </Button>
                        )}

                        {/* نیازمند اصلاح */}
                        {statusNum !== 2 && (
                            <Button
                                variant="outline"
                                color="input"
                                size="xs"
                                rounded="lg"
                                leftIcon={<RotateCcw size={14} />}
                                onClick={() => handleChangeStatus(2)}
                                disabled={mutation.isPending}
                                className="border-amber-300 text-amber-700 hover:bg-amber-50"
                            >
                                {mutation.isPending && action === 2
                                    ? "در حال ثبت..."
                                    : "نیازمند اصلاح"}
                            </Button>
                        )}

                        {/* در انتظار بررسی */}
                        {/* {statusNum !== 1 && (
                            <Button
                                variant="outline"
                                color="input"
                                size="xs"
                                rounded="lg"
                                leftIcon={<FileEdit size={14} />}
                                onClick={() => handleChangeStatus(1)}
                                disabled={mutation.isPending}
                                className="border-blue-300 text-blue-700 hover:bg-blue-50"
                            >
                                {mutation.isPending && action === 1
                                    ? "در حال ثبت..."
                                    : "در انتظار بررسی"}
                            </Button>
                        )} */}

                        {/* پیش‌نویس */}
                        {statusNum !== 0 && (
                            <Button
                                variant="outline"
                                color="input"
                                size="xs"
                                rounded="lg"
                                onClick={() => handleChangeStatus(0)}
                                disabled={mutation.isPending}
                                className="border-neutral-300 text-neutral-700 hover:bg-neutral-50"
                            >
                                {mutation.isPending && action === 0
                                    ? "در حال ثبت..."
                                    : "پیش‌نویس"}
                            </Button>
                        )}

                        <Button
                            variant="outline"
                            color="input"
                            size="xs"
                            rounded="lg"
                            onClick={onClose}
                            className="mr-auto"
                        >
                            بستن
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}