"use client";

import { useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";
import Table from "@/app/components/ui/Table";
import { Input } from "@/app/components/ui/input";
import { useGetTraineeList } from "@/core/services/Expert/queris";
import { mapApiToTraineeRowItem } from "@/core/services/Expert/mapper";

const CELL_CLASSES = {
    className: "px-3 py-3",
    thClassName: "px-3 text-s",
};

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

const normalize = (value: string) =>
    value.replace(/ي/g, "ی").replace(/ك/g, "ک").toLowerCase();

function useTouchScroll() {
    const sliderRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const startDragging = (e: any) => {
        if (!sliderRef.current) return;
        setIsDragging(true);
        const pageX = "touches" in e ? e.touches[0].pageX : e.pageX;
        setStartX(pageX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
    };

    const onDragging = (e: any) => {
        if (!isDragging || !sliderRef.current) return;
        const pageX = "touches" in e ? e.touches[0].pageX : e.pageX;
        const x = pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };

    const stopDragging = () => setIsDragging(false);

    return { sliderRef, startDragging, onDragging, stopDragging, isDragging };
}

export default function Trainees() {
    const [query, setQuery] = useState("");

    const { data, isLoading, isError } = useGetTraineeList({
        pageIndex: 1,
        take: 20,
    });

    const { sliderRef, startDragging, onDragging, stopDragging, isDragging } =
        useTouchScroll();

    const allRows = useMemo(() => {
        const items = data?.data?.items ?? [];
        return items.map(mapApiToTraineeRowItem);
    }, [data]);

    const rows = useMemo(() => {
        const q = normalize(query);
        return allRows
            .filter(
                (t: any) =>
                    !q ||
                    normalize(t.name).includes(q) ||
                    normalize(t.nationalCode).includes(q)
            )
            .map((t: any) => ({
                ...t,
                _rowClassName: "transition-colors hover:bg-neutral-50",
            }));
    }, [allRows, query]);

    const columns = useMemo(
        () => [
            {
                key: "name",
                label: "نام کارآموز",
                width: "w-[28%]",
                ...CELL_CLASSES,
                render: (row: any) => (
                    <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-blue-700">
                            {row.initial}
                        </span>
                        <span className="text-sm font-bold text-neutral-900">
                            {row.name}
                        </span>
                    </div>
                ),
            },
            {
                key: "nationalCode",
                label: "کد ملی",
                width: "w-[16%]",
                ...CELL_CLASSES,
                render: (row: any) => (
                    <span className="text-sm text-neutral-700 tabular-nums">
                        {row.nationalCode}
                    </span>
                ),
            },
            {
                key: "phoneNumber",
                label: "شماره تماس",
                width: "w-[18%]",
                ...CELL_CLASSES,
                render: (row: any) => (
                    <span className="text-sm text-neutral-700 tabular-nums" dir="ltr">
                        {row.phoneNumber}
                    </span>
                ),
            },
            {
                key: "duration",
                label: "مدت (ماه)",
                width: "w-[12%]",
                ...CELL_CLASSES,
                render: (row: any) => (
                    <span className="text-sm text-neutral-700">
                        {fa(row.duration)}
                    </span>
                ),
            },
            {
                key: "base",
                label: "پایه",
                width: "w-[10%]",
                ...CELL_CLASSES,
                render: (row: any) => (
                    <span className="text-sm text-neutral-700">
                        {fa(row.base)}
                    </span>
                ),
            },
            {
                key: "haveLicense",
                label: "پروانه",
                width: "w-[16%]",
                ...CELL_CLASSES,
                render: (row: any) => (
                    <span
                        className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-2xs font-medium",
                            row.haveLicense
                                ? "border-green-300 bg-primary-100 text-green-900"
                                : "border-red-200 bg-red-50 text-red-700"
                        )}
                    >
                        <span
                            className={cn(
                                "size-1.5 rounded-full",
                                row.haveLicense ? "bg-green-500" : "bg-red-500"
                            )}
                        />
                        {row.haveLicense ? "دارد" : "ندارد"}
                    </span>
                ),
            },
        ],
        []
    );

    return (
        <div dir="rtl" className="flex w-full flex-col gap-5 sm:px-5 p-2">
            {/* نوار جستجو + تعداد */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative w-full max-w-md">
                    <Input
                        variant="default"
                        color="input"
                        className="w-full border border-neutral-200 bg-neutral-50 pr-10 placeholder:text-neutral-500 placeholder:text-sm"
                        inputSize="sm"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="جستجوی کارآموز یا کد ملی..."
                        aria-label="جستجوی کارآموز"
                    />
                    <Search
                        size={16}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                    />
                </div>

                {!isLoading && !isError && (
                    <span className="text-2xs text-neutral-500 whitespace-nowrap">
                        {fa(rows.length)} کارآموز
                    </span>
                )}
            </div>

            {isLoading ? (
                <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
                    در حال بارگذاری کارآموزان...
                </div>
            ) : isError ? (
                <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-600">
                    خطا در دریافت لیست کارآموزان
                </div>
            ) : (
                <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
                    <div
                        ref={sliderRef}
                        onMouseDown={startDragging}
                        onMouseMove={onDragging}
                        onMouseUp={stopDragging}
                        onMouseLeave={stopDragging}
                        onTouchStart={startDragging}
                        onTouchMove={onDragging}
                        onTouchEnd={stopDragging}
                        className={cn(
                            "w-full overflow-x-auto select-none",
                            isDragging
                                ? "cursor-grabbing"
                                : "cursor-grab lg:cursor-auto",
                            "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        )}
                    >
                        <div className="min-w-200 lg:min-w-0">
                            {rows.length === 0 ? (
                                <div className="py-12 text-center text-sm text-neutral-500">
                                    کارآموزی یافت نشد.
                                </div>
                            ) : (
                                <Table
                                    tableRow={rows}
                                    tableCol={columns}
                                    HeaderPY="py-4"
                                    fixed
                                />
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}