"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import {
  GraduationCap,
  Library,
  UserCog,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  LogOut,
  type LucideIcon,
} from "lucide-react";

import { useAuthContext } from "@/core/provider/Auth";
import Loading from "@/app/components/Loading";

/* -------------------------------------------------- */
/* Types                                              */
/* -------------------------------------------------- */
interface DashboardCard {
  key: "intern" | "organization" | "supervisor";
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  tags: string[];
  viewLabel: string;
  theme: {
    blob: string;
    iconBg: string;
    iconRing: string;
    border: string;
    hoverRing: string;
    gradient: string;
  };
  requiredRole: number;
  requiresLicense: boolean;
  forbiddenFor11DigitNationalCode: boolean;
}

const ROLE = {
  ORGANIZATION: 1010,
  SUPERVISOR: 1011,
  INTERN: 1012,
} as const;

/* -------------------------------------------------- */
/* Cards config                                       */
/* -------------------------------------------------- */
const ALL_CARDS: DashboardCard[] = [
  {
    key: "intern",
    title: "داشبورد کارآموز",
    description:
      "۱۰ نمای تعاملی شامل داشبورد، ثبت‌نام، دوره‌ها، گزارش‌ها، اعتبار مالی، صندوق پیام و گواهی‌ها",
    icon: GraduationCap,
    href: "/users",
    tags: ["Tables", "Forms", "KPI Cards"],
    viewLabel: "view ۱۰",
    theme: {
      blob: "bg-emerald-100",
      iconBg: "bg-gradient-to-br from-emerald-400 to-emerald-600",
      iconRing: "ring-emerald-100",
      border: "border-emerald-100/70",
      hoverRing: "hover:ring-emerald-200",
      gradient: "from-emerald-50 via-white to-white",
    },
    requiredRole: ROLE.INTERN,
    requiresLicense: false,
    forbiddenFor11DigitNationalCode: true,
  },
  {
    key: "organization",
    title: "داشبورد سازمان",
    description:
      "۹ نمای تعاملی شامل کارآموزان، سرپرستان، دوره‌ها، عملکرد سرپرستان و گواهی‌ها",
    icon: Library,
    href: "/organization",
    tags: ["Certificates", "Reports", "Analytics"],
    viewLabel: "view ۹",
    theme: {
      blob: "bg-rose-100",
      iconBg: "bg-gradient-to-br from-rose-400 to-rose-600",
      iconRing: "ring-rose-100",
      border: "border-rose-100/70",
      hoverRing: "hover:ring-rose-200",
      gradient: "from-rose-50 via-white to-white",
    },
    requiredRole: ROLE.ORGANIZATION,
    requiresLicense: false,
    forbiddenFor11DigitNationalCode: false,
  },
  {
    key: "supervisor",
    title: "داشبورد سرپرست",
    description:
      "۷ نمای تعاملی شامل درخواست‌ها، کارآموزان، گزارش‌های ماهانه و نهایی، تنظیمات ظرفیت",
    icon: UserCog,
    href: "/supervisor",
    tags: ["Approvals", "Capacity", "Reports"],
    viewLabel: "view ۷",
    theme: {
      blob: "bg-amber-100",
      iconBg: "bg-gradient-to-br from-amber-400 to-amber-600",
      iconRing: "ring-amber-100",
      border: "border-amber-100/70",
      hoverRing: "hover:ring-amber-200",
      gradient: "from-amber-50 via-white to-white",
    },
    requiredRole: ROLE.SUPERVISOR,
    requiresLicense: true,
    forbiddenFor11DigitNationalCode: false,
  },
];

/* -------------------------------------------------- */
/* Helpers                                            */
/* -------------------------------------------------- */
const normalizeDigits = (value?: string | number | null): string => {
  if (value === null || value === undefined) return "";
  const str = String(value);
  const persian = "۰۱۲۳۴۵۶۷۸۹";
  const arabic = "٠١٢٣٤٥٦٧٨٩";
  return str
    .split("")
    .map((ch) => {
      const p = persian.indexOf(ch);
      if (p !== -1) return String(p);
      const a = arabic.indexOf(ch);
      if (a !== -1) return String(a);
      return ch;
    })
    .join("")
    .replace(/\D/g, "");
};

const isElevenDigitNationalCode = (nationalCode?: string | number | null) =>
  normalizeDigits(nationalCode).length === 11;

/* -------------------------------------------------- */
/* Card Component                                     */
/* -------------------------------------------------- */
const DashboardCardItem = ({
  card,
  index,
}: {
  card: DashboardCard;
  index: number;
}) => {
  const Icon = card.icon;

  return (
    <Link
      href={card.href}
      className="block h-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 rounded-3xl"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div
        className={`relative bg-gradient-to-br ${card.theme.gradient} bg-white rounded-3xl border ${card.theme.border} p-6 overflow-hidden h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ring-1 ring-transparent ${card.theme.hoverRing} animate-[fadeUp_0.5s_ease-out_both]`}
      >
        {/* blob */}
        <div
          className={`absolute -top-14 -start-14 w-48 h-48 rounded-full opacity-70 blur-2xl ${card.theme.blob}`}
        />
        {/* subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* arrow */}
        <div className="relative z-10 w-9 h-9 rounded-full bg-white/80 backdrop-blur shadow-sm border border-white flex items-center justify-center text-neutral-400 group-hover:text-neutral-700 group-hover:-translate-x-0.5 transition-all">
          <ChevronLeft size={16} />
        </div>

        {/* head */}
        <div className="relative z-10 flex items-start justify-between gap-4 mt-5">
          <div className="flex-1 text-right">
            <h3 className="font-extrabold text-neutral-800 text-lg mb-2 tracking-tight">
              {card.title}
            </h3>
            <p className="text-[13px] text-neutral-500 leading-6">
              {card.description}
            </p>
          </div>

          <div
            className={`w-14 h-14 rounded-2xl shrink-0 flex items-center justify-center text-white shadow-lg shadow-black/5 ${card.theme.iconBg} ring-4 ${card.theme.iconRing} group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300`}
          >
            <Icon size={26} strokeWidth={2.2} />
          </div>
        </div>

        {/* tags */}
        <div className="relative z-10 flex items-center gap-2 mt-6 flex-wrap">
          {card.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium text-neutral-600 bg-white/80 backdrop-blur border border-neutral-100 rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
          <span className="text-[11px] font-semibold text-neutral-700 bg-neutral-900/5 rounded-full px-3 py-1 ms-auto">
            {card.viewLabel}
          </span>
        </div>
      </div>
    </Link>
  );
};

/* -------------------------------------------------- */
/* Main                                               */
/* -------------------------------------------------- */
export default function HomeDashboardCards() {
  const { user, loading, Logout } = useAuthContext();
  const router = useRouter();

  const haveLicense: boolean | undefined = (user as any)?.haveLicense;

  const nationalCodeIs11 = useMemo(
    () => isElevenDigitNationalCode(user?.nationalCode),
    [user?.nationalCode]
  );

  const userRoles = useMemo(
    () => (Array.isArray(user?.roleCodes) ? user.roleCodes : []),
    [user?.roleCodes]
  );

  const hasMultipleRoles = userRoles.length > 1;

  const visibleCards = useMemo(() => {
    if (!user) return [];
    const roles = userRoles;

    return ALL_CARDS.filter((card) => {
      if (!roles.includes(card.requiredRole)) return false;
      if (card.requiresLicense && haveLicense === false) return false;
      if (card.forbiddenFor11DigitNationalCode && nationalCodeIs11) return false;
      return true;
    });
  }, [user, userRoles, haveLicense, nationalCodeIs11]);

  useEffect(() => {
    if (loading) return;
    if (!user) return;
    if (hasMultipleRoles) return;
    if (visibleCards.length === 1) {
      router.replace(visibleCards[0].href);
    }
  }, [loading, user, hasMultipleRoles, visibleCards, router]);

  if (loading) return <Loading />;
  if (!user) return null;

  const initial = (user.fullName || user.firstName || "س").trim().charAt(0);
  const firstName = user.firstName || user.fullName || "کاربر";

  if (visibleCards.length === 0) {
    return (
      <div
        dir="rtl"
        className="w-full min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-neutral-50 to-white"
      >
        <div className=" w-full bg-white rounded-3xl border border-neutral-100 shadow-sm p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={30} />
          </div>
          <h2 className="font-bold text-neutral-800 text-lg mb-2">
            پنلی برای شما فعال نیست
          </h2>
          <p className="text-sm text-neutral-500 leading-6">
            هیچ پنلی برای حساب کاربری شما فعال نشده است. لطفاً با پشتیبانی تماس
            بگیرید.
          </p>
          <button
            onClick={Logout}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <LogOut size={16} />
            خروج از حساب
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="w-full min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50"
    >
      {/* ambient gradient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-rose-100/40 blur-3xl" />
      </div>

      <div className="relative  mx-auto px-6 py-10 md:py-14">
        {/* ------- Header / Welcome ------- */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 animate-[fadeDown_0.5s_ease-out_both]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl font-extrabold shadow-lg shadow-blue-500/20">
                {initial}
              </div>
              <span className="absolute -bottom-1 -left-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={16} className="text-amber-500" />
                <span className="text-xs font-medium text-neutral-500">
                  خوش آمدید
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-extrabold text-neutral-800 tracking-tight">
                سلام، {firstName} 👋
              </h1>
              <p className="text-sm text-neutral-500 mt-1">
                برای ورود، یکی از پنل‌های زیر را انتخاب کنید.
              </p>
            </div>
          </div>

          <button
            onClick={Logout}
            className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-red-600 bg-white/70 backdrop-blur border border-neutral-200 rounded-xl px-4 py-2 transition-colors"
          >
            <LogOut size={16} />
            خروج
          </button>
        </header>

        {/* ------- Section title ------- */}
        <div className="flex items-center justify-between mb-4 animate-[fadeDown_0.6s_ease-out_both]">
          <h2 className="text-sm font-semibold text-neutral-700">
            پنل‌های در دسترس شما
          </h2>
          <span className="text-xs text-neutral-400">
            {visibleCards.length} پنل
          </span>
        </div>

        {/* ------- Cards ------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleCards.map((card, i) => (
            <DashboardCardItem key={card.key} card={card} index={i} />
          ))}
        </div>

        {/* ------- Footer hint ------- */}
        <p className="text-center text-xs text-neutral-400 mt-10">
          در صورت نیاز به دسترسی بیشتر با مدیر سامانه تماس بگیرید.
        </p>
      </div>

      {/* keyframes */}
      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeDown {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}