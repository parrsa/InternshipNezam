// 'use client'
// import { useHeaderAction } from "@/core/provider/HeaderActionProvider/HeaderAction"
// import { CircleCheck, ClipboardList, LucideIcon, UserCheck, Users } from "lucide-react"
// import { useEffect } from "react"
// import SupervisorCharts from "./components/supervisorCharts"
// import LowProgressInterns from "./components/lowProgressInterns"

// type DashboardItem = {
//     id: number
//     title: string
//     number: number
//     des: string
//     icon: LucideIcon
//     badge: string
// }

// const dashboardItems: DashboardItem[] = [
//     {
//         id: 1,
//         title: "کارآموزان فعال",
//         number: 6,
//         des: "۲ نفر جدید  ماه",
//         icon: Users,
//         badge: "text-green-900 sm:translate-y-0 translate-y-4 bg-green-100 border-green-300",
//     },
//     {
//         id: 2,
//         title: "درخواست‌های در انتظار",
//         number: 8,
//         des: "۳ فوری",
//         icon: ClipboardList,
//         badge: "text-amber-900 bg-amber-100 border-amber-300",
//     },
//     {
//         id: 3,
//         title: "گزارش‌های تأیید شده",
//         number: 14,
//         des: "۹۲٪ نرخ تأیید",
//         icon: CircleCheck,
//         badge: "text-green-900 bg-green-100 border-green-300",
//     },
//     {
//         id: 4,
//         title: "ظرفیت باقی‌مانده",
//         number: 4,
//         des: "از ۱۰ نفر سقف",
//         icon: UserCheck,
//         badge: "text-blue-900 bg-blue-100 border-blue-300",
//     },
// ]

// export default function Supervisor() {
//     const { setAction } = useHeaderAction()

//     useEffect(() => {
//         setAction(
//             <div className="text-sm  flex flex-col items-start gap-1">
//                 <p className="text-black font-bold">داشبورد سرپرست</p>
//                 <p className="text-neutral-500 text-xs font-medium">خلاصه فعالیت‌های سرپرستی</p>
//             </div>
//         )
//         return () => setAction(null)
//     }, [])

//     return (
//         <div dir="rtl" className="w-full px-4">
//             <div className="w-full grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 auto-rows-[120px] gap-5">
//                 {dashboardItems.map((item) => {
//                     const Icon = item.icon
//                     return (
//                         <div
//                             key={item.id}
//                             className="w-full h-full flex items-start gap-3 p-5 bg-white rounded-xl border border-neutral-200"
//                         >
//                             <div className="w-11 h-11 shrink-0 rounded-xl flex justify-center items-center bg-[#E8ECF7]">
//                                 <Icon size={18} className="text-blue-800" />
//                             </div>

//                             <div className="flex flex-col items-start gap-1 text-xs">
//                                 <p className="text-neutral-500 font-medium">{item.title}</p>
//                                 <p className="text-xl leading-none text-black font-bold">
//                                     {item.number.toLocaleString("fa-IR")}
//                                 </p>
//                                 <p className={`${item.badge} w-fit text-3xs text-nowrap  px-2 py-1 mt-1 rounded-xl border text-center`}>
//                                     {item.des}
//                                 </p>
//                             </div>
//                         </div>
//                     )
//                 })}
//             </div>

//             <SupervisorCharts />
//             <LowProgressInterns />
//         </div>
//     )
// }
'use client'
import { useHeaderAction } from "@/core/provider/HeaderActionProvider/HeaderAction"
import {
    CircleCheck,
    ClipboardList,
    LucideIcon,
    UserCheck,
    Users,
} from "lucide-react"
import { useEffect, useMemo } from "react"
import LowProgressInterns from "./components/lowProgressInterns"
import { useAuthContext } from "@/core/provider/Auth"
import {
    useGetDashboardInfo,
    useGetLegalInfo,
    useGetRealInfo,
} from "@/core/services/supervisor/queris"
import { isLegalSupervisor } from "@/lib/supervisorType"

type DashboardItem = {
    id: number
    title: string
    number: number
    des: string
    icon: LucideIcon
    badge: string
}

const fa = (n: number) => new Intl.NumberFormat("fa-IR").format(n)

export default function Supervisor() {
    const { setAction } = useHeaderAction()
    const { user } = useAuthContext()

    // تشخیص حقوقی/حقیقی از روی nationalCode
    const legal = isLegalSupervisor(user?.nationalCode)

    // گرفتن اطلاعات پایه (فقط یکیشون فعال میشه)
    const legalQuery = useGetLegalInfo({ enabled: legal })
    const realQuery = useGetRealInfo({ enabled: !legal })

    const profile = legal ? legalQuery.data?.data : realQuery.data?.data

    // supervisorId واقعی
    const supervisorId = useMemo(() => {
        if (legal) {
            // GetLegalInfo مستقیم supervisorId داره
            return Number((profile as any)?.supervisorId ?? 0)
        }
        // برای حقیقی: اگه API فیلد supervisorId یا id داد، اولویت داره
        // وگرنه fallback به user.id (uuid)
        const realProfile = profile as any
        return Number(realProfile?.supervisorId ?? realProfile?.id ?? 0)
    }, [legal, profile])

    const dashboardQuery = useGetDashboardInfo(supervisorId)
    const info = dashboardQuery.data?.data

    useEffect(() => {
        setAction(
            <div className="text-sm flex flex-col items-start gap-1">
                <p className="text-black font-bold">داشبورد سرپرست</p>
                <p className="text-neutral-500 text-xs font-medium">
                    خلاصه فعالیت‌های سرپرستی
                </p>
            </div>
        )
        return () => setAction(null)
    }, [])

    const dashboardItems: DashboardItem[] = useMemo(
        () => [
            {
                id: 1,
                title: "کارآموزان فعال",
                number: info?.activeTrainees ?? 0,
                des: "در حال کارآموزی",
                icon: Users,
                badge:
                    "text-green-900 sm:translate-y-0 translate-y-4 bg-green-100 border-green-300",
            },
            {
                id: 2,
                title: "درخواست‌های در حال بررسی",
                number: info?.inProgressTrainees ?? 0,
                des: `${fa(info?.rejectedTrainees ?? 0)} رد شده`,
                icon: ClipboardList,
                badge: "text-amber-900 bg-amber-100 border-amber-300",
            },
            {
                id: 3,
                title: "گزارش‌های تأیید شده",
                number: info?.approvedReports ?? 0,
                des: "تأیید شده توسط سرپرست",
                icon: CircleCheck,
                badge: "text-green-900 bg-green-100 border-green-300",
            },
            {
                id: 4,
                title: "ظرفیت باقی‌مانده",
                number: info?.remainCapacity ?? 0,
                des: "نفر",
                icon: UserCheck,
                badge: "text-blue-900 bg-blue-100 border-blue-300",
            },
        ],
        [info]
    )

    // وضعیت بارگذاری پروفایل
    const profileLoading = legal ? legalQuery.isLoading : realQuery.isLoading
    const profileError = legal ? legalQuery.isError : realQuery.isError

    if (profileLoading) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
                در حال بارگذاری اطلاعات سرپرست...
            </div>
        )
    }

    if (profileError) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                {legal
                    ? "خطا در دریافت اطلاعات سرپرست حقوقی"
                    : "خطا در دریافت اطلاعات سرپرست حقیقی"}
            </div>
        )
    }

    if (!supervisorId) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                شناسه سرپرست یافت نشد.
            </div>
        )
    }

    if (dashboardQuery.isLoading) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
                در حال بارگذاری داشبورد...
            </div>
        )
    }

    if (dashboardQuery.isError) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                خطا در دریافت اطلاعات داشبورد
            </div>
        )
    }

    return (
        <div dir="rtl" className="w-full px-4">
            <div className="w-full grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 auto-rows-[120px] gap-5">
                {dashboardItems.map((item) => {
                    const Icon = item.icon
                    return (
                        <div
                            key={item.id}
                            className="w-full h-full flex items-start gap-3 p-5 bg-white rounded-xl border border-neutral-200"
                        >
                            <div className="w-11 h-11 shrink-0 rounded-xl flex justify-center items-center bg-[#E8ECF7]">
                                <Icon size={18} className="text-blue-800" />
                            </div>

                            <div className="flex flex-col items-start gap-1 text-xs">
                                <p className="text-neutral-500 font-medium">
                                    {item.title}
                                </p>
                                <p className="text-xl leading-none text-black font-bold">
                                    {fa(item.number)}
                                </p>
                                <p
                                    className={`${item.badge} w-fit text-3xs text-nowrap px-2 py-1 mt-1 rounded-xl border text-center`}
                                >
                                    {item.des}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* نمودارها حذف شدن */}

            <LowProgressInterns trainees={info?.trainnees ?? []} />
        </div>
    )
}