"use client";

import { toFa } from "@/lib/monthUtils";

interface MonthlyCardsProps {
    reports: any[];
}

function MonthlyCards({ reports }: MonthlyCardsProps) {
    const stats = [
        {
            key: "draft",
            label: "پیش‌نویس",
            value: reports.filter(
                (r) => !r.statusTitle || r.statusTitle.includes("پیش")
            ).length,
        },
        {
            key: "pending",
            label: "در انتظار",
            value: reports.filter((r) => r.statusTitle?.includes("انتظار")).length,
        },
        {
            key: "approved",
            label: "تأیید شده",
            value: reports.filter((r) => r.statusTitle?.includes("تأیید") || r.statusTitle?.includes("تایید")).length,
        },
        {
            key: "rejected",
            label: "رد شده",
            value: reports.filter((r) => r.statusTitle?.includes("رد")).length,
        },
    ];

    return (
        <div dir="rtl" className="grid w-full grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((item) => (
                <div
                    key={item.key}
                    className="flex h-32 flex-col items-start justify-center rounded-2xl border-2 shadow-xs border-neutral-200 bg-white p-5"
                >
                    <span className="text-2xs font-normal text-neutral-500">
                        {item.label}
                    </span>
                    <span className="mt-1 text-2xl font-bold leading-tight text-black">
                        {toFa(item.value)}
                    </span>
                </div>
            ))}
        </div>
    );
}

export default MonthlyCards;