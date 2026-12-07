"use client";

import { useState } from "react";
import {
    Plus,
    Trash2,
    Power,
    Settings,
    CheckCircle2,
    CircleOff,
    X,
} from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { Select } from "@/app/components/ui/input/SelectSilde";
import { cn } from "@/lib/cn";
import {
    COMPETENCE_OPTIONS,
    FIELD_OPTIONS,
    LegalAssignment,
    getCompetenceLabel,
    getFieldLabel,
    uid,
} from "@/lib/supervisorLegalConfig";

interface LegalAssignmentsProps {
    assignments: LegalAssignment[];
    onChange: (next: LegalAssignment[]) => void;
    disabled?: boolean;
}

export function LegalAssignments({
    assignments,
    onChange,
    disabled,
}: LegalAssignmentsProps) {
    const [showAddForm, setShowAddForm] = useState(false);
    const [draftCompetence, setDraftCompetence] = useState("");
    const [draftFields, setDraftFields] = useState<string[]>([]);

    const resetDraft = () => {
        setDraftCompetence("");
        setDraftFields([]);
        setShowAddForm(false);
    };

    const toggleDraftField = (value: string) => {
        setDraftFields((prev) =>
            prev.includes(value)
                ? prev.filter((v) => v !== value)
                : [...prev, value]
        );
    };

    const handleAdd = () => {
        if (!draftCompetence || draftFields.length === 0) return;

        // جلوگیری از تکرار (competence + fields تکراری)
        const isDuplicate = assignments.some(
            (a) =>
                a.competence === draftCompetence &&
                JSON.stringify([...a.fields].sort()) ===
                    JSON.stringify([...draftFields].sort())
        );
        if (isDuplicate) {
            resetDraft();
            return;
        }

        const next: LegalAssignment = {
            id: uid(),
            competence: draftCompetence,
            fields: draftFields,
            active: true,
        };

        onChange([...assignments, next]);
        resetDraft();
    };

    const handleRemove = (id: string) => {
        onChange(assignments.filter((a) => a.id !== id));
    };

    const handleToggleActive = (id: string) => {
        onChange(
            assignments.map((a) =>
                a.id === id ? { ...a, active: !a.active } : a
            )
        );
    };

    return (
        <div
            dir="rtl"
            className="w-full rounded-2xl border-2 border-neutral-200 bg-white p-5 shadow-xs sm:p-7"
        >
            {/* هدر */}
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eef0f8] text-xs text-blue-800">
                        ۲
                    </span>
                    <div className="flex flex-col">
                        <h3 className="text-s font-semibold text-neutral-900">
                            صلاحیت‌ها و رشته‌های فعالیت
                        </h3>
                        <p className="text-3xs text-neutral-500">
                            برای هر صلاحیت، رشته‌های مرتبط را اضافه کنید.
                        </p>
                    </div>
                </div>

                {!showAddForm && (
                    <Button
                        type="button"
                        variant="solid"
                        color="input"
                        size="xs"
                        rounded="lg"
                        leftIcon={<Plus size={15} />}
                        onClick={() => setShowAddForm(true)}
                        disabled={disabled}
                    >
                        افزودن صلاحیت
                    </Button>
                )}
            </div>

            {/* فرم افزودن */}
            {showAddForm && (
                <div className="mb-5 flex flex-col gap-4 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-900">
                            افزودن صلاحیت جدید
                        </span>
                        <button
                            type="button"
                            onClick={resetDraft}
                            className="rounded-lg p-1 hover:bg-white"
                        >
                            <X size={16} className="text-neutral-500" />
                        </button>
                    </div>

                    {/* انتخاب صلاحیت */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-2xs font-semibold text-neutral-800">
                            صلاحیت
                        </label>
                        <Select
                            placeholder="انتخاب صلاحیت"
                            options={COMPETENCE_OPTIONS.map((o) => ({
                                label: o.label,
                                value: o.value,
                            }))}
                            value={draftCompetence}
                            onChange={setDraftCompetence as any}
                            className="text-2xs bg-white"
                        />
                    </div>

                    {/* انتخاب رشته‌ها */}
                    {draftCompetence && (
                        <div className="flex flex-col gap-2">
                            <label className="text-2xs font-semibold text-neutral-800">
                                رشته‌های مرتبط (چند انتخابی)
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {FIELD_OPTIONS.map((f) => {
                                    const selected = draftFields.includes(f.value);
                                    return (
                                        <button
                                            key={f.value}
                                            type="button"
                                            onClick={() => toggleDraftField(f.value)}
                                            className={cn(
                                                "h-8 rounded-lg border px-3 text-2xs transition",
                                                selected
                                                    ? "border-blue-700 bg-blue-700 font-bold text-white"
                                                    : "border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50"
                                            )}
                                        >
                                            {f.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            color="input"
                            size="xs"
                            rounded="lg"
                            onClick={resetDraft}
                        >
                            انصراف
                        </Button>
                        <Button
                            type="button"
                            variant="solid"
                            color="input"
                            size="xs"
                            rounded="lg"
                            disabled={!draftCompetence || draftFields.length === 0}
                            onClick={handleAdd}
                        >
                            ثبت
                        </Button>
                    </div>
                </div>
            )}

            {/* لیست */}
            {assignments.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-10 text-center">
                    <Settings size={26} className="text-neutral-300" />
                    <p className="text-2xs text-neutral-500">
                        هنوز صلاحیتی اضافه نکرده‌اید.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    {assignments.map((a) => (
                        <div
                            key={a.id}
                            className={cn(
                                "flex items-start gap-3 rounded-xl border bg-white p-3 transition",
                                a.active
                                    ? "border-neutral-200"
                                    : "border-dashed border-neutral-300 bg-neutral-50 opacity-70"
                            )}
                        >
                            {/* وضعیت */}
                            <div
                                className={cn(
                                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                                    a.active
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-neutral-100 text-neutral-500"
                                )}
                            >
                                {a.active ? (
                                    <CheckCircle2 size={16} />
                                ) : (
                                    <CircleOff size={16} />
                                )}
                            </div>

                            {/* محتوا */}
                            <div className="flex flex-1 flex-col gap-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-bold text-neutral-900">
                                        {getCompetenceLabel(a.competence)}
                                    </span>
                                    <span
                                        className={cn(
                                            "rounded-full px-2 py-0.5 text-3xs border",
                                            a.active
                                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                                : "border-neutral-200 bg-neutral-100 text-neutral-500"
                                        )}
                                    >
                                        {a.active ? "فعال" : "غیرفعال"}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {a.fields.map((f) => (
                                        <span
                                            key={f}
                                            className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-3xs text-neutral-700"
                                        >
                                            {getFieldLabel(f)}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* اکشن‌ها */}
                            <div className="flex shrink-0 items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => handleToggleActive(a.id)}
                                    disabled={disabled}
                                    title={a.active ? "غیرفعال کردن" : "فعال کردن"}
                                    className={cn(
                                        "rounded-lg p-1.5 transition",
                                        a.active
                                            ? "text-amber-700 hover:bg-amber-50"
                                            : "text-emerald-700 hover:bg-emerald-50",
                                        disabled && "cursor-not-allowed opacity-50"
                                    )}
                                >
                                    <Power size={15} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleRemove(a.id)}
                                    disabled={disabled}
                                    title="حذف"
                                    className={cn(
                                        "rounded-lg p-1.5 text-red-600 transition hover:bg-red-50",
                                        disabled && "cursor-not-allowed opacity-50"
                                    )}
                                >
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* راهنما */}
            <div className="mt-4 rounded-lg border-r-4 border-blue-500 bg-blue-50 p-3 text-2xs text-blue-900">
                با غیرفعال کردن یک صلاحیت/رشته، درخواست کارآموزی جدید برای آن
                پذیرفته نمی‌شود. داده‌ها بعد از ثبت نیز قابل ویرایش هستند.
            </div>
        </div>
    );
}