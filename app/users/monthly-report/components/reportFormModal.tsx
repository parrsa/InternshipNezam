// "use client";

// import { useEffect, useState } from "react";
// import { X, Upload, FileText } from "lucide-react";
// import { Button } from "@/app/components/ui/Button";
// import { Input } from "@/app/components/ui/input";
// import { Select } from "@/app/components/ui/input/SelectSilde";
// import { useInsertTraineeReport, useUpdateTraineeReport } from "@/core/services/Trainee/mutate";
// import { MONTHS } from "@/lib/monthUtils";
// import { cn } from "@/lib/cn";

// interface ReportFormModalProps {
//     isOpen: boolean;
//     onClose: () => void;
//     traineeId: number;
//     refetch?: any
//     mode: "create" | "edit";
//     initialData?: {
//         id: number;
//         description: string;
//         fileName: string | null;
//         skillStatement: string;
//         legalStatement: string;
//         workingTime: number;
//     } | null;
// }

// export function ReportFormModal({
//     isOpen,
//     onClose,
//     traineeId,
//     refetch,
//     mode,
//     initialData,
// }: ReportFormModalProps) {
//     const isEdit = mode === "edit";

//     const [month, setMonth] = useState("1");
//     const [description, setDescription] = useState("");
//     const [skillStatement, setSkillStatement] = useState("");
//     const [legalStatement, setLegalStatement] = useState("");
//     const [workingTime, setWorkingTime] = useState("");
//     const [file, setFile] = useState<File | null>(null);

//     const insertMutation = useInsertTraineeReport();
//     const updateMutation = useUpdateTraineeReport();
//     const loading = insertMutation.isPending || updateMutation.isPending;

//     useEffect(() => {
//         if (!isOpen) return;
//         if (isEdit && initialData) {
//             setDescription(initialData.description || "");
//             setSkillStatement(initialData.skillStatement || "");
//             setLegalStatement(initialData.legalStatement || "");
//             setWorkingTime(String(initialData.workingTime ?? ""));
//             setFile(null);
//         } else {
//             setMonth("1");
//             setDescription("");
//             setSkillStatement("");
//             setLegalStatement("");
//             setWorkingTime("");
//             setFile(null);
//         }
//     }, [isOpen, isEdit, initialData]);

//     if (!isOpen) return null;

//     const handleSubmit = () => {
//         if (isEdit && initialData) {
//             updateMutation.mutate(
//                 {
//                     Id: initialData.id,
//                     Description: description,
//                     FileName: file?.name || undefined,
//                     SkillStatement: skillStatement,
//                     LegalStatement: legalStatement,
//                     WorkingTime: workingTime ? Number(workingTime) : 0,
//                     File: file,
//                 },
//                 {
//                     onSuccess: () => {
//                         onClose()
//                         refetch();
//                     }
//                 }
//             );
//         } else {
//             insertMutation.mutate(
//                 {
//                     TraineeId: traineeId,
//                     Month: Number(month),
//                     FileName: file?.name || undefined,
//                     File: file,
//                     Description: description,
//                     SkillStatement: skillStatement,
//                     LegalStatement: legalStatement,
//                     WorkingTime: workingTime ? Number(workingTime) : 0,
//                 },
//                 {
//                     onSuccess: () => {
//                         onClose();
//                         refetch();
//                     }
//                 }
//             );
//         }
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
//                 <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
//                     <h2 className="text-sm font-bold text-neutral-900">
//                         {isEdit ? "ویرایش گزارش" : "گزارش جدید"}
//                     </h2>
//                     <button
//                         onClick={onClose}
//                         className="rounded-lg p-1.5 hover:bg-neutral-100"
//                     >
//                         <X size={18} />
//                     </button>
//                 </div>

//                 {/* Body */}
//                 <div className="flex flex-col gap-4 p-6">
//                     {!isEdit && (
//                         <div className="flex flex-col gap-1.5">
//                             <label className="text-xs font-medium text-neutral-700">
//                                 ماه
//                             </label>
//                             <Select
//                                 placeholder="انتخاب ماه"
//                                 options={MONTHS.map((m) => ({
//                                     label: m.label,
//                                     value: String(m.value),
//                                 }))}
//                                 value={month}
//                                 onChange={setMonth as any}
//                             />
//                         </div>
//                     )}

//                     <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-medium text-neutral-700">
//                             توضیحات
//                         </label>
//                         <textarea
//                             value={description}
//                             onChange={(e) => setDescription(e.target.value)}
//                             rows={3}
//                             className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm outline-none focus:border-blue-700"
//                             placeholder="توضیحات گزارش..."
//                         />
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-medium text-neutral-700">
//                             شرح مهارت‌ها
//                         </label>
//                         <textarea
//                             value={skillStatement}
//                             onChange={(e) => setSkillStatement(e.target.value)}
//                             rows={2}
//                             className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm outline-none focus:border-blue-700"
//                             placeholder="مهارت‌های کسب‌شده..."
//                         />
//                     </div>

//                     <div className="flex flex-col gap-1.5">
//                         <label className="text-xs font-medium text-neutral-700">
//                             شرح قانونی
//                         </label>
//                         <textarea
//                             value={legalStatement}
//                             onChange={(e) => setLegalStatement(e.target.value)}
//                             rows={2}
//                             className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm outline-none focus:border-blue-700"
//                             placeholder="موارد قانونی..."
//                         />
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div className="flex flex-col gap-1.5">
//                             <label className="text-xs font-medium text-neutral-700">
//                                 ساعت کاری
//                             </label>
//                             <Input
//                                 variant="default"
//                                 color="input"
//                                 inputSize="sm"
//                                 type="number"
//                                 value={workingTime}
//                                 onChange={(e: any) => setWorkingTime(e.target.value)}
//                                 placeholder="مثلاً 168"
//                                 className="bg-neutral-50 border-neutral-200"
//                             />
//                         </div>

//                         <div className="flex flex-col gap-1.5">
//                             <label className="text-xs font-medium text-neutral-700">
//                                 فایل پیوست
//                             </label>
//                             <label
//                                 className={cn(
//                                     "flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-2xs text-neutral-600 hover:bg-neutral-100",
//                                     file && "border-blue-300 bg-blue-50 text-blue-800"
//                                 )}
//                             >
//                                 {file ? <FileText size={16} /> : <Upload size={16} />}
//                                 <span className="truncate">
//                                     {file?.name ||
//                                         (isEdit && initialData?.fileName) ||
//                                         "انتخاب فایل"}
//                                 </span>
//                                 <input
//                                     type="file"
//                                     className="hidden"
//                                     onChange={(e) =>
//                                         setFile(e.target.files?.[0] || null)
//                                     }
//                                 />
//                             </label>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="flex items-center justify-end gap-2 border-t border-neutral-200 px-6 py-4">
//                     <Button
//                         variant="outline"
//                         color="input"
//                         size="xs"
//                         rounded="lg"
//                         onClick={onClose}
//                         disabled={loading}
//                     >
//                         انصراف
//                     </Button>
//                     <Button
//                         variant="solid"
//                         color="input"
//                         size="xs"
//                         rounded="lg"
//                         onClick={handleSubmit}
//                         disabled={loading}
//                     >
//                         {loading
//                             ? "در حال ذخیره..."
//                             : isEdit
//                                 ? "ذخیره تغییرات"
//                                 : "ثبت گزارش"}
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     );
// }

"use client";

import { useEffect, useState } from "react";
import { X, Upload, FileText } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/input";
import { Select } from "@/app/components/ui/input/SelectSilde";
import {
    useInsertTraineeReport,
    useUpdateTraineeReport,
} from "@/core/services/Trainee/mutate";
import { MONTHS } from "@/lib/monthUtils";
import { cn } from "@/lib/cn";

interface ReportFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    traineeId: number;
    mode: "create" | "edit";
    refetch?: () => void;
    initialData?: {
        id: number;
        description: string;
        fileName: string | null;
        skillStatement: string;
        legalStatement: string;
        workingTime: number;
        month?: number;
        monthTitle?: string;
    } | null;
}

export function ReportFormModal({
    isOpen,
    onClose,
    traineeId,
    mode,
    refetch,
    initialData,
}: ReportFormModalProps) {
    const isEdit = mode === "edit";

    const [month, setMonth] = useState("1");
    const [description, setDescription] = useState("");
    const [skillStatement, setSkillStatement] = useState("");
    const [legalStatement, setLegalStatement] = useState("");
    const [workingTime, setWorkingTime] = useState("");
    const [file, setFile] = useState<File | null>(null);

    const insertMutation = useInsertTraineeReport();
    const updateMutation = useUpdateTraineeReport();
    const loading = insertMutation.isPending || updateMutation.isPending;

    /* ---------- مقداردهی اولیه ---------- */
    useEffect(() => {
        if (!isOpen) return;

        if (isEdit && initialData) {
            setDescription(initialData.description ?? "");
            setSkillStatement(initialData.skillStatement ?? "");
            setLegalStatement(initialData.legalStatement ?? "");
            setWorkingTime(
                initialData.workingTime ? String(initialData.workingTime) : ""
            );
            setMonth(
                initialData.month ? String(initialData.month) : "1"
            );
            setFile(null);
        } else {
            setMonth("1");
            setDescription("");
            setSkillStatement("");
            setLegalStatement("");
            setWorkingTime("");
            setFile(null);
        }
    }, [isOpen, isEdit, initialData]);

    if (!isOpen) return null;

    const handleClose = () => {
        if (loading) return;
        onClose();
    };

    /* ---------- ثبت / ویرایش ---------- */
    const handleSubmit = () => {
        if (isEdit && initialData) {
            // ✅ فقط فیلدهای مجاز
            if (isEdit && initialData) {
                updateMutation.mutate(
                    {
                        Id: initialData.id,
                        Description: description,
                        // ✅ اگه فایل جدید داری، اسمش؛ وگرنه اسم فایل قبلی
                        FileName: file?.name || initialData.fileName || "",
                        SkillStatement: skillStatement,
                        LegalStatement: legalStatement,
                        WorkingTime: workingTime ? Number(workingTime) : 0,
                        File: file,
                    },
                    {
                        onSuccess: () => {
                            refetch?.();
                            onClose();
                        },
                    }
                );
            }
        } else {
            // ✅ همه فیلدها (شامل Month و FileName)
            insertMutation.mutate(
                {
                    TraineeId: traineeId,
                    Month: Number(month),
                    FileName: file?.name || undefined,
                    File: file,
                    Description: description,
                    SkillStatement: skillStatement,
                    LegalStatement: legalStatement,
                    WorkingTime: workingTime ? Number(workingTime) : 0,
                },
                {
                    onSuccess: () => {
                        refetch?.();
                        onClose();
                    },
                }
            );
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={handleClose}
        >
            <div
                dir="rtl"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
            >
                {/* Header */}
                <div className="sticky top-0 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
                    <h2 className="text-sm font-bold text-neutral-900">
                        {isEdit ? "ویرایش گزارش" : "گزارش جدید"}
                    </h2>
                    <button
                        onClick={handleClose}
                        disabled={loading}
                        className="rounded-lg p-1.5 hover:bg-neutral-100 disabled:opacity-50"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex flex-col gap-4 p-6">
                    {/* ماه — فقط در create قابل انتخاب، در edit غیرفعال */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-neutral-700">
                            ماه
                            {isEdit && (
                                <span className="mr-1 text-3xs text-neutral-400">
                                    (قابل ویرایش نیست)
                                </span>
                            )}
                        </label>
                        {isEdit ? (
                            <div className="rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2 text-sm text-neutral-600">
                                {initialData?.monthTitle || "—"}
                            </div>
                        ) : (
                            <Select
                                placeholder="انتخاب ماه"
                                options={MONTHS.map((m) => ({
                                    label: m.label,
                                    value: String(m.value),
                                }))}
                                value={month}
                                onChange={setMonth as any}
                            />
                        )}
                    </div>

                    {/* توضیحات */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-neutral-700">
                            توضیحات
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm outline-none focus:border-blue-700"
                            placeholder="توضیحات گزارش..."
                        />
                    </div>

                    {/* شرح مهارت‌ها */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-neutral-700">
                            شرح مهارت‌ها
                        </label>
                        <textarea
                            value={skillStatement}
                            onChange={(e) => setSkillStatement(e.target.value)}
                            rows={2}
                            className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm outline-none focus:border-blue-700"
                            placeholder="مهارت‌های کسب‌شده..."
                        />
                    </div>

                    {/* شرح قانونی */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-neutral-700">
                            شرح قانونی
                        </label>
                        <textarea
                            value={legalStatement}
                            onChange={(e) => setLegalStatement(e.target.value)}
                            rows={2}
                            className="w-full rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-sm outline-none focus:border-blue-700"
                            placeholder="موارد قانونی..."
                        />
                    </div>

                    {/* ساعت کاری + فایل */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-neutral-700">
                                ساعت کاری
                            </label>
                            <Input
                                variant="default"
                                color="input"
                                inputSize="sm"
                                type="number"
                                value={workingTime}
                                onChange={(e: any) =>
                                    setWorkingTime(e.target.value)
                                }
                                placeholder="مثلاً 168"
                                className="bg-neutral-50 border-neutral-200"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-neutral-700">
                                فایل پیوست
                                {isEdit && initialData?.fileName && (
                                    <span className="mr-1 text-3xs text-neutral-400">
                                        (فایل فعلی: {initialData.fileName})
                                    </span>
                                )}
                            </label>
                            <label
                                className={cn(
                                    "flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-2xs text-neutral-600 hover:bg-neutral-100",
                                    file &&
                                        "border-blue-300 bg-blue-50 text-blue-800"
                                )}
                            >
                                {file ? (
                                    <FileText size={16} />
                                ) : (
                                    <Upload size={16} />
                                )}
                                <span className="truncate">
                                    {file?.name || "انتخاب فایل جدید"}
                                </span>
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) =>
                                        setFile(e.target.files?.[0] || null)
                                    }
                                />
                            </label>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 flex items-center justify-end gap-2 border-t border-neutral-200 bg-white px-6 py-4">
                    <Button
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
                        variant="solid"
                        color="input"
                        size="xs"
                        rounded="lg"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading
                            ? "در حال ذخیره..."
                            : isEdit
                            ? "ذخیره تغییرات"
                            : "ثبت گزارش"}
                    </Button>
                </div>
            </div>
        </div>
    );
}