"use client";

import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/cn";

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n);

interface PaginationProps {
    currentPage: number; // 1-based
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}

export function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    className,
}: PaginationProps) {
    if (totalPages <= 1) return null;

    // تولید شماره صفحاتی که نمایش داده می‌شن
    const getPageNumbers = (): (number | "...")[] => {
        const pages: (number | "...")[] = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
            return pages;
        }

        pages.push(1);
        const start = Math.max(2, currentPage - 1);
        const end = Math.min(totalPages - 1, currentPage + 1);

        if (start > 2) pages.push("...");
        for (let i = start; i <= end; i++) pages.push(i);
        if (end < totalPages - 1) pages.push("...");
        pages.push(totalPages);

        return pages;
    };

    return (
        <div
            dir="rtl"
            className={cn(
                "flex items-center justify-center gap-1.5",
                className
            )}
        >
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition",
                    currentPage <= 1
                        ? "cursor-not-allowed border-neutral-100 text-neutral-300"
                        : "border-neutral-200 text-neutral-700 hover:bg-neutral-50"
                )}
                aria-label="صفحه قبل"
            >
                <ChevronRight size={14} />
            </button>

            {getPageNumbers().map((p, i) =>
                p === "..." ? (
                    <span
                        key={`ellipsis-${i}`}
                        className="px-1 text-2xs text-neutral-400"
                    >
                        ...
                    </span>
                ) : (
                    <button
                        key={p}
                        type="button"
                        onClick={() => onPageChange(p)}
                        className={cn(
                            "h-8 min-w-8 rounded-lg border px-2 text-2xs font-medium transition",
                            p === currentPage
                                ? "border-blue-700 bg-blue-700 text-white"
                                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                        )}
                    >
                        {fa(p)}
                    </button>
                )
            )}

            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition",
                    currentPage >= totalPages
                        ? "cursor-not-allowed border-neutral-100 text-neutral-300"
                        : "border-neutral-200 text-neutral-700 hover:bg-neutral-50"
                )}
                aria-label="صفحه بعد"
            >
                <ChevronLeft size={14} />
            </button>
        </div>
    );
}