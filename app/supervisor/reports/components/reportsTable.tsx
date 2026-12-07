"use client";

import { Eye } from "lucide-react";
import { cn } from "@/lib/cn";
import { getStatusConfig, statusFromTitle } from "@/lib/reportStatus";

const fa = (n: number | string) => new Intl.NumberFormat("fa-IR").format(Number(n) || 0);

interface ReportsTableProps {
    reports: any[];
    onRowClick: (report: any) => void;
}

export function ReportsTable({ reports, onRowClick }: ReportsTableProps) {
    return (
        <div className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[1000px] text-right">
                    <thead>
                        <tr className="border-b border-neutral-200 bg-neutral-50">
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                کارآموز
                            </th>
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                کد درخواست
                            </th>
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                دوره
                            </th>
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                رشته
                            </th>
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                صلاحیت
                            </th>
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                ساعت
                            </th>
                            <th className="px-3 py-3 text-2xs font-semibold text-neutral-700">
                                تاریخ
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
                        {reports.map((r) => {
                            const statusNum = statusFromTitle(r.statusTitle);
                            const statusConf = getStatusConfig(statusNum);

                            return (
                                <tr
                                    key={r.id}
                                    className="border-b border-neutral-100 hover:bg-neutral-50/60 cursor-pointer"
                                    onClick={() => onRowClick(r)}
                                >
                                    <td className="px-3 py-3">
                                        <div className="flex items-center gap-2">
                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-3xs font-bold text-indigo-700">
                                                {r.firstName?.charAt(0) ?? "-"}
                                            </span>
                                            <span className="text-xs font-bold text-neutral-900">
                                                {r.firstName} {r.lastName}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-3 py-3 text-3xs text-neutral-700 tabular-nums">
                                        {r.requestNo || "—"}
                                    </td>
                                    <td className="px-3 py-3 text-xs text-neutral-700">
                                        {r.monthTitle || "—"}
                                    </td>
                                    <td className="px-3 py-3 text-2xs text-neutral-700">
                                        {r.field || "—"}
                                    </td>
                                    <td className="px-3 py-3 text-2xs text-neutral-700">
                                        {r.competence || "—"}
                                    </td>
                                    <td className="px-3 py-3 text-2xs text-neutral-700 tabular-nums">
                                        {fa(r.workingTime ?? 0)}
                                    </td>
                                    <td className="px-3 py-3 text-2xs text-neutral-700 tabular-nums">
                                        {fa(r.createDate)}
                                    </td>
                                    <td className="px-3 py-3">
                                        <span
                                            className={cn(
                                                "inline-flex rounded-full border px-2 py-0.5 text-2xs",
                                                statusConf.className
                                            )}
                                        >
                                            {r.statusTitle || statusConf.label}
                                        </span>
                                    </td>
                                    <td className="px-3 py-3">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onRowClick(r);
                                            }}
                                            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-2 py-1 text-3xs font-bold text-neutral-800 hover:bg-neutral-100"
                                        >
                                            <Eye size={12} />
                                            جزئیات
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}