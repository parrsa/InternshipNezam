export const REPORT_STATUS = {
    0: {
        label: "پیش‌نویس",
        className: "border-neutral-200 bg-neutral-50 text-neutral-700",
        color: "#64748B",
    },
    1: {
        label: "در انتظار بررسی",
        className: "border-amber-300 bg-amber-50 text-amber-800",
        color: "#D97706",
    },
    2: {
        label: "نیازمند اصلاح",
        className: "border-rose-300 bg-rose-50 text-rose-800",
        color: "#E11D48",
    },
    3: {
        label: "تأیید شده",
        className: "border-emerald-300 bg-emerald-50 text-emerald-800",
        color: "#059669",
    },
} as const;

export const statusFromTitle = (title: string): number => {
    if (!title) return 0;
    if (title.includes("پیش")) return 0;
    if (title.includes("انتظار")) return 1;
    if (title.includes("اصلاح") || title.includes("رد")) return 2;
    if (title.includes("تأیید") || title.includes("تایید")) return 3;
    return 0;
};

export const getStatusConfig = (status: number) =>
    REPORT_STATUS[status as keyof typeof REPORT_STATUS] ?? REPORT_STATUS[0];