"use client";

import { useMemo, useState } from "react";
import {
    Building2,
    MapPin,
    Ruler,
    Layers,
    Calendar,
    Search,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Select } from "@/app/components/ui/input/SelectSilde";
import { SupervisorProject } from "@/core/services/supervisor/type";
import { cn } from "@/lib/cn";

interface ProjectsListProps {
    projects: SupervisorProject[];
}

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

const normalize = (v: string) =>
    (v || "").replace(/ي/g, "ی").replace(/ك/g, "ک").toLowerCase();

const STATUS_STYLE: Record<string, string> = {
    "در حال اجرا": "border-emerald-300 bg-emerald-50 text-emerald-800",
    "در حال ثبت": "border-amber-300 bg-amber-50 text-amber-800",
};

const PAGE_SIZE = 12;

export function ProjectsList({ projects }: ProjectsListProps) {
    const [query, setQuery] = useState("");
    const [fieldFilter, setFieldFilter] = useState("all");
    const [competenceFilter, setCompetenceFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [page, setPage] = useState(1);

    // استخراج یکتاها برای فیلتر
    const fieldOptions = useMemo(() => {
        const set = new Set(projects.map((p) => p.field).filter(Boolean));
        return [
            { label: "همه رشته‌ها", value: "all" },
            ...Array.from(set).map((f) => ({ label: f, value: f })),
        ];
    }, [projects]);

    const competenceOptions = useMemo(() => {
        const set = new Set(projects.map((p) => p.competence).filter(Boolean));
        return [
            { label: "همه صلاحیت‌ها", value: "all" },
            ...Array.from(set).map((c) => ({ label: c, value: c })),
        ];
    }, [projects]);

    const statusOptions = useMemo(() => {
        const set = new Set(projects.map((p) => p.status).filter(Boolean));
        return [
            { label: "همه وضعیت‌ها", value: "all" },
            ...Array.from(set).map((s) => ({ label: s, value: s })),
        ];
    }, [projects]);

    // فیلتر
    const filtered = useMemo(() => {
        const q = normalize(query);
        return projects.filter((p) => {
            if (fieldFilter !== "all" && p.field !== fieldFilter) return false;
            if (competenceFilter !== "all" && p.competence !== competenceFilter)
                return false;
            if (statusFilter !== "all" && p.status !== statusFilter) return false;
            if (!q) return true;
            return (
                normalize(p.address || "").includes(q) ||
                normalize(p.trackingCode || "").includes(q) ||
                normalize(p.fileNo || "").includes(q)
            );
        });
    }, [projects, query, fieldFilter, competenceFilter, statusFilter]);

    // صفحه‌بندی
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    const resetPage = () => setPage(1);

    return (
        <div className="w-full rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            {/* هدر */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-neutral-900">
                    پروژه‌ها
                    <span className="mr-2 rounded-full bg-neutral-100 px-2 py-0.5 text-2xs text-neutral-600">
                        {fa(filtered.length)} از {fa(projects.length)}
                    </span>
                </h2>
            </div>

            {/* فیلترها */}
            <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-4">
                <div className="relative md:col-span-1">
                    <Input
                        variant="default"
                        color="input"
                        inputSize="sm"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            resetPage();
                        }}
                        placeholder="جستجو در آدرس/کد..."
                        className="w-full border border-neutral-200 bg-neutral-50 pr-9"
                    />
                    <Search
                        size={14}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                    />
                </div>

                <Select
                    options={fieldOptions}
                    value={fieldFilter}
                    onChange={(v) => {
                        setFieldFilter(v);
                        resetPage();
                    }}
                    placeholder="رشته"
                    className="text-2xs bg-[#FCFBF8] border-neutral-200"
                />
                <Select
                    options={competenceOptions}
                    value={competenceFilter}
                    onChange={(v) => {
                        setCompetenceFilter(v);
                        resetPage();
                    }}
                    placeholder="صلاحیت"
                    className="text-2xs bg-[#FCFBF8] border-neutral-200"
                />
                <Select
                    options={statusOptions}
                    value={statusFilter}
                    onChange={(v) => {
                        setStatusFilter(v);
                        resetPage();
                    }}
                    placeholder="وضعیت"
                    className="text-2xs bg-[#FCFBF8] border-neutral-200"
                />
            </div>

            {/* لیست */}
            {paginated.length === 0 ? (
                <div className="py-12 text-center text-sm text-neutral-500">
                    پروژه‌ای یافت نشد.
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {paginated.map((p, idx) => (
                        <div
                            key={`${p.trackingCode}-${p.fileNo}-${idx}`}
                            className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-neutral-300 hover:shadow-sm"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                                        <Building2 size={15} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-2xs text-neutral-500">
                                            کد رهگیری
                                        </span>
                                        <span className="text-xs font-bold text-neutral-900 tabular-nums">
                                            {p.trackingCode || "—"}
                                        </span>
                                    </div>
                                </div>
                                <span
                                    className={cn(
                                        "rounded-full border px-2 py-0.5 text-2xs",
                                        STATUS_STYLE[p.status] ||
                                            "border-neutral-200 bg-neutral-50 text-neutral-700"
                                    )}
                                >
                                    {p.status || "—"}
                                </span>
                            </div>

                            {p.address && (
                                <div className="flex items-start gap-1.5 text-2xs text-neutral-600">
                                    <MapPin size={12} className="mt-0.5 shrink-0 text-neutral-400" />
                                    <span className="line-clamp-2">{p.address}</span>
                                </div>
                            )}

                            <div className="mt-auto grid grid-cols-3 gap-2 border-t border-neutral-100 pt-2 text-2xs">
                                <div className="flex flex-col items-center">
                                    <span className="flex items-center gap-1 text-neutral-400">
                                        <Ruler size={11} />
                                        متراژ
                                    </span>
                                    <span className="font-bold text-neutral-900 tabular-nums">
                                        {fa(p.area)}
                                    </span>
                                </div>
                                <div className="flex flex-col items-center border-x border-neutral-100">
                                    <span className="flex items-center gap-1 text-neutral-400">
                                        <Layers size={11} />
                                        طبقات
                                    </span>
                                    <span className="font-bold text-neutral-900">
                                        {fa(p.floorCount)}
                                    </span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="flex items-center gap-1 text-neutral-400">
                                        <Calendar size={11} />
                                        سال
                                    </span>
                                    <span className="font-bold text-neutral-900">
                                        {fa(p.year)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1 border-t border-neutral-100 pt-2">
                                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-2xs text-blue-800 border border-blue-100">
                                    {p.field || "—"}
                                </span>
                                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-2xs text-emerald-800 border border-emerald-100">
                                    {p.competence || "—"}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* صفحه‌بندی */}
            {totalPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-2">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-lg border",
                            safePage === 1
                                ? "cursor-not-allowed border-neutral-100 text-neutral-300"
                                : "border-neutral-200 text-neutral-700 hover:bg-neutral-50"
                        )}
                    >
                        <ChevronRight size={16} />
                    </button>
                    <span className="text-2xs text-neutral-600">
                        صفحه {fa(safePage)} از {fa(totalPages)}
                    </span>
                    <button
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={safePage === totalPages}
                        className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-lg border",
                            safePage === totalPages
                                ? "cursor-not-allowed border-neutral-100 text-neutral-300"
                                : "border-neutral-200 text-neutral-700 hover:bg-neutral-50"
                        )}
                    >
                        <ChevronLeft size={16} />
                    </button>
                </div>
            )}
        </div>
    );
}