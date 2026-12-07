"use client";

import { Search } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Select } from "@/app/components/ui/input/SelectSilde";
import { MONTHS } from "@/lib/monthUtils";
import { REPORT_STATUS } from "@/lib/reportStatus";

interface Filters {
    firstName: string;
    lastName: string;
    requestNo: string;
    month: string;
    status: string;
}

interface Props {
    filters: Filters;
    onFiltersChange: (f: Filters) => void;
    total: number;
}

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

const monthOptions = [
    { label: "همه ماه‌ها", value: "" },
    ...MONTHS.map((m) => ({ label: m.label, value: String(m.value) })),
];

const statusOptions = [
    { label: "همه وضعیت‌ها", value: "" },
    ...Object.entries(REPORT_STATUS).map(([key, val]) => ({
        label: val.label,
        value: key,
    })),
];

export function ReportsFilters({ filters, onFiltersChange, total }: Props) {
    const update = (key: keyof Filters, value: string) =>
        onFiltersChange({ ...filters, [key]: value });

    return (
        <div className="w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold text-neutral-900">
                    گزارش‌های کارآموزان
                </h2>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-2xs text-neutral-600">
                    {fa(total)} گزارش
                </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
                <Input
                    variant="default"
                    color="input"
                    inputSize="sm"
                    value={filters.firstName}
                    onChange={(e: any) => update("firstName", e.target.value)}
                    placeholder="نام کارآموز..."
                    className="w-full border border-neutral-200 bg-neutral-50"
                />
                <Input
                    variant="default"
                    color="input"
                    inputSize="sm"
                    value={filters.lastName}
                    onChange={(e: any) => update("lastName", e.target.value)}
                    placeholder="نام خانوادگی..."
                    className="w-full border border-neutral-200 bg-neutral-50"
                />
                <Input
                    variant="default"
                    color="input"
                    inputSize="sm"
                    value={filters.requestNo}
                    onChange={(e: any) => update("requestNo", e.target.value)}
                    placeholder="کد درخواست..."
                    className="w-full border border-neutral-200 bg-neutral-50"
                />
                <Select
                    placeholder="ماه"
                    options={monthOptions}
                    value={filters.month}
                    onChange={(v: string) => update("month", v)}
                    className="text-2xs bg-[#FCFBF8] border-neutral-200"
                />
                <Select
                    placeholder="وضعیت"
                    options={statusOptions}
                    value={filters.status}
                    onChange={(v: string) => update("status", v)}
                    className="text-2xs bg-[#FCFBF8] border-neutral-200"
                />
            </div>
        </div>
    );
}