export const MONTHS = [
    { value: 1, label: "فروردین" },
    { value: 2, label: "اردیبهشت" },
    { value: 3, label: "خرداد" },
    { value: 4, label: "تیر" },
    { value: 5, label: "مرداد" },
    { value: 6, label: "شهریور" },
    { value: 7, label: "مهر" },
    { value: 8, label: "آبان" },
    { value: 9, label: "آذر" },
    { value: 10, label: "دی" },
    { value: 11, label: "بهمن" },
    { value: 12, label: "اسفند" },
];

export const toFa = (v: string | number) =>
    String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

// statusTitle → رنگ
export const getStatusStyle = (statusTitle: string) => {
    if (statusTitle?.includes("تأیید") || statusTitle?.includes("تایید"))
        return "border-green-400 bg-green-100 text-green-900";
    if (statusTitle?.includes("انتظار") || statusTitle?.includes("ارسال"))
        return "border-amber-300 bg-amber-100 text-amber-900";
    if (statusTitle?.includes("رد"))
        return "border-red-200 bg-red-100 text-red-700";
    // پیش‌نویس
    return "border-neutral-300 bg-neutral-100 text-neutral-700";
};