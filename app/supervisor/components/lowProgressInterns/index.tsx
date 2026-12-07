'use client'

import { Users } from "lucide-react"

type Trainee = {
    name: string
}

interface LowProgressInternsProps {
    trainees: Trainee[]
}

const AVATAR_COLORS = [
    "bg-blue-100 text-blue-800",
    "bg-indigo-100 text-indigo-800",
    "bg-emerald-100 text-emerald-800",
    "bg-amber-100 text-amber-800",
    "bg-rose-100 text-rose-800",
    "bg-purple-100 text-purple-800",
    "bg-teal-100 text-teal-800",
    "bg-orange-100 text-orange-800",
]

const getAvatarColor = (name: string) => {
    let hash = 0
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash)
    }
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export default function LowProgressInterns({ trainees }: LowProgressInternsProps) {
    return (
        <div dir="rtl" className="w-full px-4 mt-4">
            <div className="w-full bg-white rounded-2xl border border-neutral-200 p-6 flex flex-col gap-4">
                {/* هدر */}
                <div className="flex items-center gap-2">
                    <Users size={16} className="text-blue-800" />
                    <p className="text-black font-bold text-sm">کارآموزان فعلی</p>
                    {trainees.length > 0 && (
                        <span className="text-2xs text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">
                            {trainees.length.toLocaleString("fa-IR")} نفر
                        </span>
                    )}
                </div>

                {/* لیست */}
                {trainees.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-2 py-10">
                        <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center">
                            <Users size={20} className="text-neutral-400" />
                        </div>
                        <p className="text-sm text-neutral-500">
                            در حال حاضر کارآموزی فعال ندارید.
                        </p>
                    </div>
                ) : (
                    <div
                        className="flex flex-col max-h-[420px] overflow-y-auto pl-1"
                        style={{
                            scrollbarWidth: "thin",
                            scrollbarColor: "#CBD5E1 transparent",
                        }}
                    >
                        {trainees.map((item, index) => (
                            <div
                                key={`${item.name}-${index}`}
                                className={`flex items-center justify-between gap-4 py-3 ${
                                    index !== trainees.length - 1
                                        ? "border-b border-neutral-100"
                                        : ""
                                }`}
                            >
                                {/* آواتار و اطلاعات */}
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className={`w-10 h-10 shrink-0 rounded-full text-sm flex justify-center items-center font-bold ${getAvatarColor(
                                            item.name || ""
                                        )}`}
                                    >
                                        {item.name?.trim().charAt(0) || "-"}
                                    </div>
                                    <div className="flex flex-col gap-0.5 min-w-0">
                                        <p className="text-black font-bold text-sm truncate">
                                            {item.name}
                                        </p>
                                    </div>
                                </div>

                                {/* بج فعال */}
                                <span className="flex items-center gap-1.5 text-green-900 bg-green-50 border border-green-200 text-2xs font-medium px-2 py-1 rounded-full whitespace-nowrap">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    فعال
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}