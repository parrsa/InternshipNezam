"use client";

import { Building2, User, Briefcase, Award, FileText, Download } from "lucide-react";
import { cn } from "@/lib/cn";

interface ProfileHeaderProps {
    supervisorName: string;
    base: string;
    competence: string;
    field: string;
    workExperience: number;
    fileCV: string | null;
    isLegal: boolean;
    cvDownloadUrl?: string;
}

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

const splitAndTrim = (value?: string) =>
    (value || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

export function ProfileHeader({
    supervisorName,
    base,
    competence,
    field,
    workExperience,
    fileCV,
    isLegal,
    cvDownloadUrl,
}: ProfileHeaderProps) {
    const initial = supervisorName?.trim().charAt(0) || "-";
    const competences = splitAndTrim(competence);
    const fields = splitAndTrim(field);

    return (
        <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                {/* آواتار و نام */}
                <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-700">
                        {isLegal ? <Building2 size={28} /> : initial}
                    </div>
                    <div className="flex flex-col gap-1">
                        <h1 className="text-lg font-bold text-neutral-900">
                            {supervisorName}
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 text-2xs text-neutral-500">
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-blue-800 border border-blue-200">
                                <Award size={12} />
                                پایه {base || "—"}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-800 border border-amber-200">
                                <Briefcase size={12} />
                                {fa(workExperience)} سال سابقه
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 text-neutral-700 border border-neutral-200">
                                {isLegal ? "شخص حقوقی" : "شخص حقیقی"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* دانلود رزومه */}
                {fileCV && cvDownloadUrl && (
                    <a
                        href={cvDownloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 self-start rounded-lg border border-neutral-200 bg-[#FDFCF8] px-3 py-2 text-2xs font-bold text-neutral-900 hover:bg-neutral-50"
                    >
                        <FileText size={14} />
                        <span>مشاهده رزومه</span>
                        <Download size={14} />
                    </a>
                )}
            </div>

            {/* رشته‌ها */}
            {fields.length > 0 && (
                <div className="mt-5 flex flex-col gap-2">
                    <span className="text-2xs font-medium text-neutral-500">
                        رشته‌های تخصصی
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                        {fields.map((f, i) => (
                            <span
                                key={i}
                                className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-2xs text-neutral-700"
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* صلاحیت‌ها */}
            {competences.length > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                    <span className="text-2xs font-medium text-neutral-500">
                        صلاحیت‌ها
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                        {competences.map((c, i) => (
                            <span
                                key={i}
                                className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-2xs text-emerald-800"
                            >
                                {c}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}