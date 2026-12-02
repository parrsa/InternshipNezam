

// // "use client";

// // import { useMemo, useState } from "react";
// // import { Supervisor, SupervisorCard } from "./components/supervisorCard";
// // import { SupervisorFilterBar } from "./components/supervisorFilterBar";
// // import { SendRequestBanner } from "./components/sendRequstBanner";



// // const FIELD_OPTIONS = [
// //   { label: "همه رشته‌ها", value: "all" },
// //   { label: "مهندسی عمران", value: "civil" },
// //   { label: "معماری", value: "architecture" },
// //   { label: "برق", value: "electrical" },
// // ];

// // const SUPERVISORS: Supervisor[] = [
// //   {
// //     id: "rezaei",
// //     name: "مهندس رضایی",
// //     initial: "ر",
// //     specialties: "مهندسی عمران — طراح / ناظر / مجری",
// //     level: 3,
// //     experience: 12,
// //     score: 85,
// //     capacity: { current: 5, max: 8, percent: 60 },
// //     activeProjects: 3,
// //     type: "real",
// //     field: "civil",
// //   },
// //   {
// //     id: "ahmadi",
// //     name: "مهندس احمدی",
// //     initial: "ا",
// //     specialties: "مهندسی برق — طراح / ناظر",
// //     level: 2,
// //     experience: 9,
// //     score: 92,
// //     capacity: { current: 5, max: 8, percent: 62 },
// //     activeProjects: 2,
// //     type: "real",
// //     field: "electrical",
// //   },
// //   {
// //     id: "pars",
// //     name: "شرکت مهندسین مشاور پارس",
// //     initial: "پ",
// //     specialties: "مهندسی عمران — طراح / ناظر / مجری",
// //     level: 3,
// //     experience: 20,
// //     score: 90,
// //     capacity: { current: 2, max: 6, percent: 33 },
// //     activeProjects: 6,
// //     type: "legal",
// //     field: "civil",
// //   },
// //   {
// //     id: "karimi",
// //     name: "مهندس کریمی",
// //     initial: "ک",
// //     specialties: "مهندسی معماری — طراح",
// //     level: 3,
// //     experience: 15,
// //     score: 88,
// //     capacity: { current: 4, max: 8, percent: 50 },
// //     activeProjects: 4,
// //     type: "real",
// //     field: "architecture",
// //   },
// // ];

// // export default function SupervisorParent() {
// //   const [selectedId, setSelectedId] = useState<string | null>("rezaei");
// //   const [field, setField] = useState("all");

// //   const selected = SUPERVISORS.find((s) => s.id === selectedId);

// //   const visible = useMemo(
// //     () => SUPERVISORS.filter((s) => field === "all" || s.field === field),
// //     [field]
// //   );

// //   const handleSelect = (id: string) =>
// //     setSelectedId((prev) => (prev === id ? null : id));

// //   return (
// //     <div className="flex w-full flex-col gap-6 p-4">
// //       <SupervisorFilterBar
// //         selectedName={selected?.name}
// //         fieldValue={field}
// //         fieldOptions={FIELD_OPTIONS}
// //         onFieldChange={setField}
// //       />

// //       <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
// //         {visible.map((s) => (
// //           <SupervisorCard
// //             key={s.id}
// //             supervisor={s}
// //             active={s.id === selectedId}
// //             onSelect={handleSelect}
// //           />
// //         ))}
// //       </div>

// //       <SendRequestBanner />

// //     </div>
// //   );
// // }

// // "use client";

// // import { useMemo, useState } from "react";
// // import { SupervisorCard } from "./components/supervisorCard";
// // import { SupervisorFilterBar } from "./components/supervisorFilterBar";
// // import { SendRequestBanner } from "./components/sendRequstBanner";
// // import { useGetSupervisorsForSelect } from "@/core/services/Trainee/queris";
// // import { mapApiToSupervisor } from "./mapper";

// // const FIELD_OPTIONS = [
// //     { label: "همه رشته‌ها", value: "all" },
// //     { label: "مهندسی عمران", value: "civil" },
// //     { label: "معماری", value: "architecture" },
// //     { label: "برق", value: "electrical" },
// // ];

// // export default function SupervisorParent() {
// //     const [selectedId, setSelectedId] = useState<string | null>(null);
// //     const [field, setField] = useState("all");

// //     const { data, isLoading, isError } = useGetSupervisorsForSelect({
// //         pageIndex: 1,
// //         take: 20,
// //         nationalCode: "",
// //         licenseNumber: "",
// //     });

// //     const supervisors = useMemo(() => {
// //         const items = data?.data?.items ?? [];
// //         return items.map(mapApiToSupervisor);
// //     }, [data]);

// //     const selected = supervisors.find((s) => s.id === selectedId);

// //     const visible = useMemo(
// //         () => supervisors.filter((s) => field === "all" || s.field === field),
// //         [supervisors, field]
// //     );

// //     const handleSelect = (id: string) =>
// //         setSelectedId((prev) => (prev === id ? null : id));

// //     if (isLoading) return <div className="p-4 text-sm">در حال بارگذاری سرپرستان...</div>;
// //     if (isError) return <div className="p-4 text-sm text-red-600">خطا در دریافت لیست سرپرستان</div>;

// //     return (
// //         <div className="flex w-full flex-col gap-6 p-4">
// //             <SupervisorFilterBar
// //                 selectedName={selected?.name}
// //                 fieldValue={field}
// //                 fieldOptions={FIELD_OPTIONS}
// //                 onFieldChange={setField}
// //             />

// //             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
// //                 {visible.length === 0 ? (
// //                     <p className="text-sm text-gray-500">سرپرستی یافت نشد.</p>
// //                 ) : (
// //                     visible.map((s) => (
// //                         <SupervisorCard
// //                             key={s.id}
// //                             supervisor={s}
// //                             active={s.id === selectedId}
// //                             onSelect={handleSelect}
// //                         />
// //                     ))
// //                 )}
// //             </div>

// //             <SendRequestBanner />
// //         </div>
// //     );
// // }
// "use client";

// import { useMemo, useState } from "react";
// import { SupervisorCard } from "./components/supervisorCard";
// import { SupervisorFilterBar } from "./components/supervisorFilterBar";
// import { SendRequestBanner } from "./components/sendRequstBanner";
// import { useGetSupervisorsForSelect } from "@/core/services/Trainee/queris";
// import { useSelectSupervisor } from "@/core/services/Trainee/mutate";
// import { mapApiToSupervisor } from "./mapper";

// const FIELD_OPTIONS = [
//   { label: "همه رشته‌ها", value: "all" },
//   { label: "مهندسی معماری", value: "مهندسی معماری" },
//   { label: "مهندسی عمران", value: "مهندسی عمران" },
//   { label: "مهندسی برق", value: "مهندسی برق" },
// ];

// export default function SupervisorParent() {
//   const [selectedId, setSelectedId] = useState<string | null>(null);
//   const [field, setField] = useState("all");
//   const [description, setDescription] = useState("");

//   const { data, isLoading, isError } = useGetSupervisorsForSelect({
//     pageIndex: 1,
//     take: 20,
//     nationalCode: "",
//     licenseNumber: "",
//   });

//   const selectMutation = useSelectSupervisor();

//   const supervisors = useMemo(() => {
//     const items = data?.data?.items ?? [];
//     return items.map(mapApiToSupervisor);
//   }, [data]);

//   const selected = supervisors.find((s: any) => s.id === selectedId);

//   const visible = useMemo(
//     () => supervisors.filter((s: any) => field === "all" || s.field === field),
//     [supervisors, field]
//   );

//   const handleSelect = (id: string) =>
//     setSelectedId((prev) => (prev === id ? null : id));

//   const handleSubmit = () => {
//     if (!selectedId) return;
//     selectMutation.mutate({
//       supervisorId: Number(selectedId),
//       description: description.trim(),
//     });
//   };

//   if (isLoading) return <div className="p-4 text-sm">در حال بارگذاری سرپرستان...</div>;
//   if (isError) return <div className="p-4 text-sm text-red-600">خطا در دریافت لیست سرپرستان</div>;

//   return (
//     <div className="flex w-full flex-col gap-6 p-4">
//       <SupervisorFilterBar
//         selectedName={selected?.name}
//         fieldValue={field}
//         fieldOptions={FIELD_OPTIONS}
//         onFieldChange={setField}
//       />

//       <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//         {visible.length === 0 ? (
//           <p className="text-sm text-gray-500">سرپرستی یافت نشد.</p>
//         ) : (
//           visible.map((s: any) => (
//             <SupervisorCard
//               key={s.id}
//               supervisor={s}
//               active={s.id === selectedId}
//               onSelect={handleSelect}
//             />
//           ))
//         )}
//       </div>

//       {/* توضیحات (اختیاری) */}
//       <div className="flex flex-col gap-2">
//         <label className="text-xs text-gray-700">
//           توضیحات (اختیاری) برای سرپرست انتخاب‌شده
//         </label>
//         <textarea
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           rows={3}
//           placeholder="مثلاً: درخواست نظارت بر پروژه مسکونی..."
//           className="w-full rounded-lg border border-gray-200 bg-[#FCFBF8] p-3 text-xs outline-none focus:border-blue-800"
//         />
//       </div>

//       <SendRequestBanner
//         disabled={!selectedId || selectMutation.isPending}
//         loading={selectMutation.isPending}
//         onSubmit={handleSubmit}
//       />
//     </div>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

import { SupervisorCard } from "./components/supervisorCard";
import { SupervisorFilterBar } from "./components/supervisorFilterBar";
import { SendRequestBanner } from "./components/sendRequstBanner";
import {
  useGetSupervisorsForSelect,
  useGetInfoTrainee,
} from "@/core/services/Trainee/queris";
import { useSelectSupervisor } from "@/core/services/Trainee/mutate";
import { mapApiToSupervisor } from "./mapper";
import StepsPart from "../request-tracking/components/stepsPart";

const STEP = {
  Registration: 0,
  PaidPrice: 10,
  SupervisorSelect: 20,
  SendRequestToSupervisor: 30,
  ConfirmedBySupervisor: 40,
  ConfirmedByOrganization: 50,
  Finished: 60,
} as const;

const FIELD_OPTIONS = [
  { label: "همه رشته‌ها", value: "all" },
  { label: "مهندسی معماری", value: "مهندسی معماری" },
  { label: "مهندسی عمران", value: "مهندسی عمران" },
  { label: "مهندسی برق", value: "مهندسی برق" },
];

export default function SupervisorParent() {
  const router = useRouter();

  const { data: infoData, isLoading: infoLoading } = useGetInfoTrainee();
  const trainee = infoData?.data;
  const step: number = trainee?.step ?? 0;

  /* ✅ فقط وقتی step === 20 است، لیست سرپرستان را fetch کن */
  const shouldFetchSupervisors: any = step === STEP.SupervisorSelect;

  const {
    data,
    isLoading,
    isError,
  } = useGetSupervisorsForSelect(
    {
      pageIndex: 1,
      take: 20,
      nationalCode: "",
      licenseNumber: "",
    },
    // { enabled: shouldFetchSupervisors }, // ← اگر query hook از options پشتیبانی کند
  );

  const selectMutation = useSelectSupervisor();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [field, setField] = useState("all");
  const [description, setDescription] = useState("");

  const supervisors = useMemo(() => {
    const items = data?.data?.items ?? [];
    return items.map(mapApiToSupervisor);
  }, [data]);

  const selected = supervisors.find((s: any) => s.id === selectedId);

  const visible = useMemo(
    () => supervisors.filter((s: any) => field === "all" || s.field === field),
    [supervisors, field],
  );

  const handleSelect = (id: string) =>
    setSelectedId((prev) => (prev === id ? null : id));

  const handleSubmit = () => {
    if (!selectedId) return;
    selectMutation.mutate({
      supervisorId: Number(selectedId),
      description: description.trim(),
    });
  };

  /* ──────────────────────────────────────────────── */
  /* 1) در حال لود اطلاعات کارآموز                    */
  /* ──────────────────────────────────────────────── */
  if (infoLoading) {
    return (
      <div className="p-4 text-sm text-neutral-500">
        در حال دریافت اطلاعات...
      </div>
    );
  }

  /* ──────────────────────────────────────────────── */
  /* 2) اگر step < 20 → کاربر نباید اینجا باشد        */
  /* ──────────────────────────────────────────────── */
  if (step < STEP.SupervisorSelect) {
    return (
      <div className="w-full px-4 md:px-7 py-6">
        <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
          <StepsPart step={step} requestCode={trainee?.requestNo ?? ""} />
          <section
            dir="rtl"
            className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center"
          >
            <p className="text-sm font-semibold text-amber-800">
              هنوز به مرحله انتخاب سرپرست نرسیده‌اید
            </p>
            <p className="mt-1 text-xs text-amber-700">
              لطفاً ابتدا مراحل ثبت‌نام و پرداخت را تکمیل کنید.
            </p>
            <button
              type="button"
              onClick={() => router.push("/users/register")}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
            >
              <ArrowRight size={14} />
              بازگشت به صفحه ثبت‌نام
            </button>
          </section>
        </div>
      </div>
    );
  }

  /* ──────────────────────────────────────────────── */
  /* 3) اگر step > 20 → قبلاً انتخاب انجام شده         */
  /*    → بنر «قبلاً انتخاب شده» + استپر کامل          */
  /* ──────────────────────────────────────────────── */
  if (step > STEP.SupervisorSelect) {
    return (
      <div className="w-full px-4 md:px-7 py-6">
        <div className="mx-auto flex w-full flex-col gap-5">
          <StepsPart step={step} requestCode={trainee?.requestNo ?? ""} />

          <AlreadySelectedBanner step={step} />

          {/* <div className="flex justify-center">
            <button
              type="button"
              onClick={() => router.push("/users/request-tracking")}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 transition-colors"
            >
              پیگیری وضعیت درخواست
              <ArrowRight size={14} className="rotate-180" />
            </button>
          </div> */}
        </div>
      </div>
    );
  }

  /* ──────────────────────────────────────────────── */
  /* 4) step === 20 → لیست سرپرستان                   */
  /* ──────────────────────────────────────────────── */
  if (isLoading) {
    return (
      <div className="p-4 text-sm text-neutral-500">
        در حال بارگذاری سرپرستان...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 text-sm text-red-600">
        خطا در دریافت لیست سرپرستان
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 p-4">
      <StepsPart step={step} requestCode={trainee?.requestNo ?? ""} />

      <SupervisorFilterBar
        selectedName={selected?.name}
        fieldValue={field}
        fieldOptions={FIELD_OPTIONS}
        onFieldChange={setField}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visible.length === 0 ? (
          <p className="text-sm text-gray-500">سرپرستی یافت نشد.</p>
        ) : (
          visible.map((s: any) => (
            <SupervisorCard
              key={s.id}
              supervisor={s}
              active={s.id === selectedId}
              onSelect={handleSelect}
            />
          ))
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-700">
          توضیحات (اختیاری) برای سرپرست انتخاب‌شده
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="مثلاً: درخواست نظارت بر پروژه مسکونی..."
          className="w-full rounded-lg border border-gray-200 bg-[#FCFBF8] p-3 text-xs outline-none focus:border-blue-800"
        />
      </div>

      <SendRequestBanner
        disabled={!selectedId || selectMutation.isPending}
        loading={selectMutation.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

/* ──────────────────────────────────────────────── */
/* بنر «قبلاً انتخاب شده»                            */
/* ──────────────────────────────────────────────── */
function AlreadySelectedBanner({ step }: { step: number }) {
  const isWaitingSupervisor = step === STEP.SendRequestToSupervisor;
  const isWaitingOrganization = step === STEP.ConfirmedBySupervisor;
  const isWaitingStart = step === STEP.ConfirmedByOrganization;
  const isFinished = step >= STEP.Finished;

  const config = isFinished
    ? {
      icon: CheckCircle2,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      title: "کارآموزی شما آغاز شده است",
      description:
        "فرآیند انتخاب سرپرست و تأییدهای لازم قبلاً انجام شده و کارآموزی شما فعال است.",
    }
    : isWaitingStart
      ? {
        icon: CheckCircle2,
        iconBg: "bg-emerald-100",
        iconColor: "text-emerald-600",
        title: "در انتظار آغاز کارآموزی",
        description:
          "سازمان درخواست شما را تأیید کرده است. به‌زودی کارآموزی شما آغاز می‌شود.",
      }
      : isWaitingOrganization
        ? {
          icon: Clock,
          iconBg: "bg-blue-100",
          iconColor: "text-blue-600",
          title: "در انتظار تأیید سازمان",
          description:
            "سرپرست شما درخواست را تأیید کرده است. اکنون سازمان در حال بررسی نهایی است.",
        }
        : {
          icon: Clock,
          iconBg: "bg-amber-100",
          iconColor: "text-amber-600",
          title: "سرپرست شما قبلاً انتخاب شده است",
          description:
            "فرآیند انتخاب سرپرست کارآموزی شما پیش‌تر تکمیل شده است. لطفاً منتظر تأیید سرپرست بمانید.",
        };

  const Icon = config.icon;

  return (
    <section
      dir="rtl"
      className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${config.iconBg}`}
        >
          <Icon className={`h-6 w-6 ${config.iconColor}`} />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-neutral-900">
            {config.title}
          </h3>
          <p className="mt-1.5 text-xs leading-6 text-neutral-600">
            {config.description}
          </p>
        </div>
      </div>
    </section>
  );
}