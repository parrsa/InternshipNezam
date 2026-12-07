"use client";

import { useMemo, useState } from "react";
import {
    Search,
    Eye,
    Power,
    Building2,
    X,
    Users,
} from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Select } from "@/app/components/ui/input/SelectSilde";
import { Pagination } from "@/app/components/pagination";
import { cn } from "@/lib/cn";
import { useGetAllSupervisors } from "@/core/services/supervisor/queris";
import { useGetProfileInfo } from "@/core/services/supervisor/queris";
import type { SupervisorListItemApi } from "@/core/services/supervisor/type";

/* ============================================================
   Helpers
   ============================================================ */
const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

const normalize = (v: string) =>
    (v || "").replace(/ي/g, "ی").replace(/ك/g, "ک").toLowerCase().trim();

const isLegalByNationalCode = (nationalCode?: string) =>
    String(nationalCode ?? "").trim().length === 11;

interface SupervisorRow {
    id: number;
    fullName: string;
    initial: string;
    type: "real" | "legal";
    typeTitle: string;
    fields: string[];
    competences: string[];
    nationalCode: string;
    activeTrainees: number;
    acceptanceCapacity: number;
    workExperience: number;
    status: "active" | "inactive";
}

function mapApiToRow(item: SupervisorListItemApi): SupervisorRow {
    const isLegal = isLegalByNationalCode(item.nationalCode);
    return {
        id: item.id,
        fullName: item.fullName,
        initial: item.fullName?.trim().charAt(0) ?? "-",
        type: isLegal ? "legal" : "real",
        typeTitle: isLegal ? "حقوقی" : "حقیقی",
        fields: (item.fieldList || "")
            .split(",")
            .map((f) => f.trim())
            .filter(Boolean),
        competences: (item.competence || "")
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean),
        nationalCode: item.nationalCode,
        activeTrainees: Number(item.traineeCapacity ?? 0),
        acceptanceCapacity: Number(item.acceptanceCapacity ?? 0),
        workExperience: Number(item.workExperience ?? 0),
        status: "active",
    };
}

const STATUS_STYLE = {
    active: "border-emerald-200 bg-emerald-50 text-emerald-800",
    inactive: "border-neutral-200 bg-neutral-100 text-neutral-600",
} as const;

const PAGE_SIZE = 10;

// memberType mapping
const MEMBER_TYPE_MAP: Record<string, number> = {
    all: 0,
    real: 1,
    legal: 2,
};

/* ============================================================
   Page
   ============================================================ */
export default function SupervisorsPage() {
    const [page, setPage] = useState(1);
    const [query, setQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    const [profileId, setProfileId] = useState<number | null>(null);

    const { data, isLoading, isError, isFetching } = useGetAllSupervisors({
        pageIndex: page,
        take: PAGE_SIZE,
        // memberType: MEMBER_TYPE_MAP[typeFilter] ?? 0,
    });

    const items = useMemo(() => data?.data?.items ?? [], [data]);
    const totalCount = data?.data?.totalCount ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

    const rows = useMemo(() => items.map(mapApiToRow), [items]);

    // جستجو فقط روی صفحه‌ی فعلی (چون سرورساید paginate می‌کنیم)
    const filtered = useMemo(() => {
        const q = normalize(query);
        if (!q) return rows;
        return rows.filter(
            (r) =>
                normalize(r.fullName).includes(q) ||
                r.nationalCode.includes(q)
        );
    }, [rows, query]);

    // اگه فیلتر نوع تغییر کرد، برگرد به صفحه 1
    const handleTypeChange = (v: string) => {
        setTypeFilter(v);
        setPage(1);
    };

    const typeOptions = [
        { label: "همه", value: "all" },
        { label: "حقیقی", value: "real" },
        { label: "حقوقی", value: "legal" },
    ];

    return (
        <div dir="rtl" className="w-full flex flex-col gap-4 px-4 py-4">
            {/* ========== هدر و فیلترها ========== */}
            <div className="w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Users size={18} className="text-blue-800" />
                        <h2 className="text-sm font-bold text-neutral-900">
                            سرپرستان
                        </h2>
                        {isFetching && (
                            <span className="text-3xs text-neutral-400">
                                (در حال بارگذاری...)
                            </span>
                        )}
                    </div>
                    <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-2xs text-neutral-600">
                        {fa(totalCount)} سرپرست
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {/* جستجو (روی صفحه فعلی) */}
                    <div className="relative">
                        <Input
                            variant="default"
                            color="input"
                            inputSize="sm"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="جستجو در این صفحه (نام/کد ملی)..."
                            className="w-full border border-neutral-200 bg-neutral-50 pr-9"
                        />
                        <Search
                            size={14}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                        />
                    </div>

                    {/* نوع */}
                    <Select
                        placeholder="نوع شخص"
                        options={typeOptions}
                        value={typeFilter}
                        onChange={handleTypeChange as any}
                        className="text-2xs bg-[#FCFBF8] border-neutral-200"
                    />
                </div>
            </div>

            {/* ========== جدول ========== */}
            {isLoading ? (
                <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                    در حال بارگذاری سرپرستان...
                </div>
            ) : isError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center text-sm text-red-600">
                    خطا در دریافت لیست سرپرستان
                </div>
            ) : filtered.length === 0 ? (
                <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
                    سرپرستی یافت نشد.
                </div>
            ) : (
                <div className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                    <div className="w-full overflow-x-auto">
                        <table className="w-full min-w-[1000px] text-right">
                            <thead>
                                <tr className="border-b border-neutral-200 bg-neutral-50">
                                    <th className="px-4 py-3 text-2xs font-semibold text-neutral-700">
                                        نام سرپرست
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        نوع
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        رشته
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        صلاحیت
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        پایه
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        کارآموزان فعال
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        وضعیت
                                    </th>
                                    <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                        عملیات
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((r) => {
                                    const isLegal = r.type === "legal";
                                    return (
                                        <tr
                                            key={r.id}
                                            className="border-b border-neutral-100 transition hover:bg-neutral-50/60"
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                                                        {isLegal ? (
                                                            <Building2 size={16} />
                                                        ) : (
                                                            r.initial
                                                        )}
                                                    </div>
                                                    <div className="flex flex-col min-w-0">
                                                        <span className="text-xs font-bold text-neutral-900 truncate">
                                                            {r.fullName}
                                                        </span>
                                                        <span className="text-3xs text-neutral-500 tabular-nums">
                                                            {r.nationalCode}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-3 py-3">
                                                <span
                                                    className={cn(
                                                        "inline-flex rounded-full border px-2 py-0.5 text-2xs",
                                                        isLegal
                                                            ? "border-sky-200 bg-sky-50 text-sky-800"
                                                            : "border-neutral-200 bg-neutral-50 text-neutral-700"
                                                    )}
                                                >
                                                    {r.typeTitle}
                                                </span>
                                            </td>

                                            <td className="px-3 py-3">
                                                <div className="flex max-w-[220px] flex-wrap gap-1">
                                                    {r.fields.slice(0, 2).map((f) => (
                                                        <span
                                                            key={f}
                                                            className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-3xs text-neutral-700"
                                                        >
                                                            {f}
                                                        </span>
                                                    ))}
                                                    {r.fields.length > 2 && (
                                                        <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-3xs text-neutral-500">
                                                            +{fa(r.fields.length - 2)}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-3 py-3">
                                                <div className="flex flex-wrap gap-1">
                                                    {r.competences.map((c) => (
                                                        <span
                                                            key={c}
                                                            className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-3xs text-emerald-800"
                                                        >
                                                            {c}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>

                                            <td className="px-3 py-3 text-xs text-neutral-700">
                                                —
                                            </td>

                                            <td className="px-3 py-3 text-xs">
                                                <span className="font-bold text-neutral-900 tabular-nums">
                                                    {fa(r.activeTrainees)}
                                                </span>
                                                <span className="text-3xs text-neutral-500">
                                                    {" / "}
                                                    {fa(r.acceptanceCapacity)}
                                                </span>
                                            </td>

                                            <td className="px-3 py-3">
                                                <span
                                                    className={cn(
                                                        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-2xs",
                                                        STATUS_STYLE[r.status]
                                                    )}
                                                >
                                                    <span
                                                        className={cn(
                                                            "h-1.5 w-1.5 rounded-full",
                                                            r.status === "active"
                                                                ? "bg-emerald-500"
                                                                : "bg-neutral-400"
                                                        )}
                                                    />
                                                    {r.status === "active"
                                                        ? "فعال"
                                                        : "غیرفعال"}
                                                </span>
                                            </td>

                                            <td className="px-3 py-3">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        title="فعال / غیرفعال"
                                                        className={cn(
                                                            "inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-3xs font-bold transition",
                                                            r.status === "active"
                                                                ? "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                                                                : "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                                                        )}
                                                    >
                                                        <Power size={12} />
                                                        {r.status === "active"
                                                            ? "غیرفعال"
                                                            : "فعال"}
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setProfileId(r.id)}
                                                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2 py-1 text-3xs font-bold text-neutral-800 hover:bg-neutral-100"
                                                    >
                                                        <Eye size={12} />
                                                        پروفایل
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* ========== Pagination ========== */}
                    {totalPages > 1 && (
                        <div className="border-t border-neutral-200 bg-white px-4 py-3">
                            <Pagination
                                currentPage={page}
                                totalPages={totalPages}
                                onPageChange={setPage}
                            />
                        </div>
                    )}
                </div>
            )}

            {/* ========== مودال پروفایل ========== */}
            {profileId && (
                <ProfileModal
                    supervisorId={profileId}
                    onClose={() => setProfileId(null)}
                />
            )}
        </div>
    );
}

/* ============================================================
   Profile Modal (داخل همین فایل — همون نسخه قبلی با جدول)
   ============================================================ */
function ProfileModal({
    supervisorId,
    onClose,
}: {
    supervisorId: number;
    onClose: () => void;
}) {
    const { data, isLoading, isError } = useGetProfileInfo(supervisorId);
    const profile = data?.data;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                dir="rtl"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-xl flex flex-col"
            >
                <div className="flex shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-5 py-3">
                    <h2 className="text-sm font-bold text-neutral-900">
                        پروفایل سرپرست
                    </h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 hover:bg-neutral-100"
                    >
                        <X size={16} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                    {isLoading ? (
                        <div className="py-10 text-center text-sm text-neutral-500">
                            در حال بارگذاری...
                        </div>
                    ) : isError || !profile ? (
                        <div className="py-10 text-center text-sm text-red-600">
                            خطا در دریافت پروفایل
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                                <span className="text-xs font-bold text-neutral-900">
                                    {profile.supervisorName}
                                </span>
                                <span className="text-2xs text-neutral-600">
                                    پایه {profile.base || "—"} —{" "}
                                    {fa(profile.workExperience ?? 0)} سال سابقه
                                </span>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-neutral-200 p-3">
                                    <span className="text-2xs text-neutral-500">
                                        صلاحیت
                                    </span>
                                    <p className="mt-1 text-xs text-neutral-900">
                                        {profile.competence || "—"}
                                    </p>
                                </div>
                                <div className="rounded-xl border border-neutral-200 p-3">
                                    <span className="text-2xs text-neutral-500">
                                        رشته‌ها
                                    </span>
                                    <p className="mt-1 text-xs text-neutral-900">
                                        {profile.field || "—"}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl border border-neutral-200">
                                <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-3 py-2">
                                    <span className="text-xs font-bold text-neutral-900">
                                        پروژه‌ها
                                    </span>
                                    <span className="rounded-full bg-white border border-neutral-200 px-2 py-0.5 text-2xs text-neutral-700">
                                        {fa(profile.projects?.length ?? 0)} پروژه
                                    </span>
                                </div>

                                {(profile.projects?.length ?? 0) === 0 ? (
                                    <div className="py-8 text-center text-2xs text-neutral-500">
                                        پروژه‌ای ثبت نشده است.
                                    </div>
                                ) : (
                                    <div
                                        className="max-h-[420px] overflow-y-auto"
                                        style={{
                                            scrollbarWidth: "thin",
                                            scrollbarColor: "#CBD5E1 transparent",
                                        }}
                                    >
                                        <table className="w-full text-right">
                                            <thead className="sticky top-0 bg-white shadow-sm">
                                                <tr className="border-b border-neutral-100">
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">#</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">کد رهگیری</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">آدرس</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">متراژ</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">طبقات</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">رشته</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">صلاحیت</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">سال</th>
                                                    <th className="px-3 py-2 text-3xs font-semibold text-neutral-600">وضعیت</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {profile.projects?.map((p, i) => (
                                                    <tr
                                                        key={`${p.trackingCode}-${p.fileNo}-${i}`}
                                                        className="border-b border-neutral-50 hover:bg-neutral-50/60"
                                                    >
                                                        <td className="px-3 py-2 text-3xs text-neutral-400 tabular-nums">{fa(i + 1)}</td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700 tabular-nums">{p.trackingCode || "—"}</td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700 max-w-[200px]">
                                                            <span className="block truncate" title={p.address || ""}>
                                                                {p.address || "—"}
                                                            </span>
                                                        </td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700 tabular-nums">{fa(p.area ?? 0)}</td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700">{fa(p.floorCount ?? 0)}</td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700 whitespace-nowrap">{p.field || "—"}</td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700 whitespace-nowrap">{p.competence || "—"}</td>
                                                        <td className="px-3 py-2 text-3xs text-neutral-700">{fa(p.year ?? 0)}</td>
                                                        <td className="px-3 py-2">
                                                            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-3xs text-amber-800 whitespace-nowrap">
                                                                {p.status || "—"}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}