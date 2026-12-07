// // "use client";

// // import { useAuthContext } from "@/core/provider/Auth";
// // import {
// //     useGetLegalInfo,
// //     useGetRealInfo,
// //     useGetProfileInfo,
// // } from "@/core/services/supervisor/queris";
// // import { isLegalSupervisor } from "@/lib/supervisorType";
// // import { ProfileHeader } from "./components/profileHeader";
// // import { ProjectsList } from "./components/projectsList";

// // export default function SupervisorProfilePage() {
// //     const { user } = useAuthContext();
// //     const legal = isLegalSupervisor(user?.nationalCode);

// //     const legalQuery = useGetLegalInfo({ enabled: legal });
// //     const realQuery = useGetRealInfo({ enabled: !legal });
// //     const profile = legal ? legalQuery.data?.data : realQuery.data?.data;

// //     const supervisorId = Number((profile as any)?.supervisorId ?? 0);

// //     const profileQuery = useGetProfileInfo(supervisorId);
// //     const info = profileQuery.data?.data;

// //     // لینک دانلود CV (فایل توسط بک‌اند احتمالاً از همون DownloadReport یا مشابه سرو می‌شه)
// //     const cvDownloadUrl =
// //         info?.fileCV && supervisorId
// //             ? `/api/Supervisor/DownloadCV/${info.fileCV}`
// //             : undefined;

// //     if (legalQuery.isLoading || realQuery.isLoading) {
// //         return (
// //             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
// //                 در حال بارگذاری اطلاعات سرپرست...
// //             </div>
// //         );
// //     }

// //     if (legalQuery.isError || realQuery.isError) {
// //         return (
// //             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
// //                 خطا در دریافت اطلاعات سرپرست
// //             </div>
// //         );
// //     }

// //     if (!supervisorId) {
// //         return (
// //             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
// //                 شناسه سرپرست یافت نشد.
// //             </div>
// //         );
// //     }

// //     if (profileQuery.isLoading) {
// //         return (
// //             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
// //                 در حال بارگذاری پروفایل...
// //             </div>
// //         );
// //     }

// //     if (profileQuery.isError || !info) {
// //         return (
// //             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
// //                 خطا در دریافت پروفایل
// //             </div>
// //         );
// //     }

// //     return (
// //         <div dir="rtl" className="flex w-full flex-col gap-4 px-4 py-4">
// //             <ProfileHeader
// //                 supervisorName={info.supervisorName}
// //                 base={info.base}
// //                 competence={info.competence}
// //                 field={info.field}
// //                 workExperience={info.workExperience}
// //                 fileCV={info.fileCV}
// //                 isLegal={legal}
// //                 cvDownloadUrl={cvDownloadUrl}
// //             />

// //             <ProjectsList projects={info.projects || []} />
// //         </div>
// //     );
// // }

// "use client";

// import { useAuthContext } from "@/core/provider/Auth";
// import {
//     useGetLegalInfo,
//     useGetRealInfo,
//     useGetProfileInfo,
// } from "@/core/services/supervisor/queris";
// import { isLegalSupervisor } from "@/lib/supervisorType";
// import { ProfileHeader } from "./components/profileHeader";
// import { ProjectsList } from "./components/projectsList";

// export default function SupervisorProfilePage() {
//     const { user } = useAuthContext();

//     // ✅ تشخیص حقیقی/حقوقی از روی کد ملی کاربر
//     const nationalCode = user?.nationalCode ?? "";
//     const legal = isLegalSupervisor(nationalCode);

//     // گرفتن اطلاعات پایه (فقط یکیشون enabled می‌شه)
//     const legalQuery = useGetLegalInfo({ enabled: legal });
//     const realQuery = useGetRealInfo({ enabled: !legal });

//     const profile = legal ? legalQuery.data?.data : realQuery.data?.data;

//     // ✅ supervisorId رو از پاسخ می‌گیریم
//     // - حقوقی: GetLegalInfo مستقیم supervisorId داره
//     // - حقیقی: باید از id یا supervisorId استفاده کنیم
//     const supervisorId = Number(
//         (profile as any)?.supervisorId ?? (profile as any)?.id ?? 0
//     );

//     const profileQuery = useGetProfileInfo(supervisorId);
//     const info = profileQuery.data?.data;

//     /* ---------- Loading ---------- */
//     if (legalQuery.isLoading || realQuery.isLoading) {
//         return (
//             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
//                 در حال بارگذاری اطلاعات سرپرست...
//             </div>
//         );
//     }

//     /* ---------- Error ---------- */
//     if (legalQuery.isError || realQuery.isError) {
//         return (
//             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
//                 خطا در دریافت اطلاعات سرپرست
//             </div>
//         );
//     }

//     /* ---------- supervisorId نداشتیم ---------- */
//     if (!supervisorId) {
//         return (
//             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
//                 شناسه سرپرست یافت نشد. لطفاً با پشتیبانی تماس بگیرید.
//             </div>
//         );
//     }

//     /* ---------- Loading پروفایل ---------- */
//     if (profileQuery.isLoading) {
//         return (
//             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
//                 در حال بارگذاری پروفایل...
//             </div>
//         );
//     }

//     /* ---------- خطای پروفایل ---------- */
//     if (profileQuery.isError || !info) {
//         return (
//             <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
//                 خطا در دریافت پروفایل
//             </div>
//         );
//     }

//     return (
//         <div dir="rtl" className="flex w-full flex-col gap-4 px-4 py-4">
//             <ProfileHeader
//                 supervisorName={info.supervisorName}
//                 base={info.base}
//                 competence={info.competence}
//                 field={info.field}
//                 workExperience={info.workExperience}
//                 fileCV={info.fileCV}
//                 isLegal={legal}
//                 cvDownloadUrl={undefined} // لینک دانلود CV جدا می‌ذاریم پایین‌تر
//             />

//             <ProjectsList projects={info.projects || []} />
//         </div>
//     );
// }

"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/core/config/api";
import {
    useGetAllSupervisors,
    useGetProfileInfo,
} from "@/core/services/supervisor/queris";
import { isLegalSupervisor } from "@/lib/supervisorType";
import { ProfileHeader } from "./components/profileHeader";
import { ProjectsList } from "./components/projectsList";

export default function SupervisorProfilePage() {
    /* ---------- ۱) CurrentUserInfo ---------- */
    const currentUserQuery = useQuery({
        queryKey: ["currentUserInfo"],
        queryFn: async () => {
            const res = await api.get("/User/CurrentUserInfo");
            return res.data;
        },
        staleTime: 0,
        retry: 1,
        refetchOnWindowFocus: false,
    });

    const currentUser = currentUserQuery.data?.data ?? null;
    const nationalCode = String(currentUser?.nationalCode ?? "").trim();
    const legal = isLegalSupervisor(nationalCode);

    /* ---------- ۲) پیدا کردن supervisorId از GetAllSupervisors ---------- */
    const supervisorsQuery = useGetAllSupervisors({
        pageIndex: 1,
        take: 100,
        nationalCode,
        memberType: legal ? 2 : 1,
    });

    const items = supervisorsQuery.data?.data?.items ?? [];

    // ✅ فیلتر سمت کلاینت (برای اطمینان)
    const supervisorItem = items.find(
        (s: any) => String(s.nationalCode).trim() === nationalCode
    ) ?? items[0];

    const supervisorId = Number(supervisorItem?.id ?? 0);

    /* ---------- ۳) پروفایل کامل ---------- */
    const profileQuery = useGetProfileInfo(supervisorId);
    const info = profileQuery.data?.data;

    /* ---------- Loading ---------- */
    if (currentUserQuery.isLoading || supervisorsQuery.isLoading) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
                در حال بارگذاری...
            </div>
        );
    }

    /* ---------- Error ---------- */
    if (currentUserQuery.isError || supervisorsQuery.isError) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                خطا در دریافت اطلاعات
            </div>
        );
    }

    /* ---------- supervisorId ---------- */
    if (!supervisorId) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                شناسه سرپرست یافت نشد. لطفاً با پشتیبانی تماس بگیرید.
            </div>
        );
    }

    /* ---------- Loading profile ---------- */
    if (profileQuery.isLoading) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-neutral-500">
                در حال بارگذاری پروفایل...
            </div>
        );
    }

    if (profileQuery.isError || !info) {
        return (
            <div dir="rtl" className="w-full px-4 py-20 text-center text-sm text-red-600">
                خطا در دریافت پروفایل
            </div>
        );
    }

    return (
        <div dir="rtl" className="flex w-full flex-col gap-4 px-4 py-4">
            <ProfileHeader
                supervisorName={info.supervisorName}
                base={info.base}
                competence={info.competence}
                field={info.field}
                workExperience={info.workExperience}
                fileCV={info.fileCV}
                isLegal={legal}
                cvDownloadUrl={undefined}
            />
            <ProjectsList projects={info.projects || []} />
        </div>
    );
}