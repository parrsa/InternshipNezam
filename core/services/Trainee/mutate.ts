import { useMutation, useQueryClient } from "@tanstack/react-query";
import { KeyGetInfoTrainee } from "./key";
import { RegistrationTrainee } from "./api";
import { toastify } from "@/app/components/ui/Toasts";

export const useRegistrationTrainee = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: any) => RegistrationTrainee(data),

        onSuccess: (response: any) => {
            // ⚠️ بک‌اند حتی در خطای منطقی هم HTTP 200 با isSuccess: false برمی‌گردونه
            if (response?.isSuccess) {
                toastify("success", response.message || "ثبت‌نام با موفقیت انجام شد");

                // اطلاعات کارآموز رو رفرش کن
                queryClient.invalidateQueries({ queryKey: [KeyGetInfoTrainee] });
            } else {
                toastify("error", response?.message || "خطا در ثبت‌نام");
            }
        },

        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با سرور";
            toastify("error", msg);
        },
    });
};

import { PaymentTrainee } from "./api";


export const usePaymentTrainee = () => {
    return useMutation({
        mutationFn: ({
            traineeId,
            competences,
        }: {
            traineeId: number;
            competences: number[];
        }) => PaymentTrainee(traineeId, competences),

        onSuccess: (response: any) => {
            if (response?.isSuccess && response?.data?.accessToken) {
                toastify(
                    "success",
                    response.message || "در حال انتقال به درگاه پرداخت...",
                );

                const { accessToken, terminalId } = response.data;
                console.log(response)
                // ساخت فرم و submit خودکار به شاپرک
                const form = document.createElement("form");
                form.method = "POST";
                form.action = "https://sepehr.shaparak.ir:8080/Pay";
                form.style.display = "none";

                const fields: Record<string, string> = {
                    TerminalID: String(terminalId),
                    token: accessToken,
                    getMethod: "1",
                };

                Object.entries(fields).forEach(([name, value]) => {
                    const input = document.createElement("input");
                    input.type = "hidden";
                    input.name = name;
                    input.value = value;
                    form.appendChild(input);
                });

                document.body.appendChild(form);
                form.submit();
                document.body.removeChild(form);
            } else {
                toastify("error", response?.message || "خطا در دریافت توکن پرداخت");
            }
        },

        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با درگاه پرداخت";
            toastify("error", msg);
        },
    });
};
import { VerifyPaymentTrainee } from "./api";

export const useVerifyPaymentTrainee = () => {
    return useMutation({
        mutationFn: (data: Parameters<typeof VerifyPaymentTrainee>[0]) =>
            VerifyPaymentTrainee(data),

        onSuccess: (response: any) => {
            if (response?.isSuccess) {
                toastify("success", response.message || "پرداخت با موفقیت تأیید شد");
            } else {
                toastify("error", response?.message || "خطا در تأیید پرداخت");
            }
        },

        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با سرور";
            toastify("error", msg);
        },
    });
};

// core/services/Trainee/mutate.ts
export const useGetPaymentToken = () => {
    return useMutation({
        mutationFn: ({ traineeId, competences }: {
            traineeId: number;
            competences: number[];
        }) => PaymentTrainee(traineeId, competences),

        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با درگاه پرداخت";
            toastify("error", msg);
        },
    });
};

// core/utils/redirectToShaparak.ts
export function redirectToShaparak(accessToken: string, terminalId: number | string) {
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "https://sepehr.shaparak.ir:8080/Pay";
    form.style.display = "none";

    const fields: Record<string, string> = {
        TerminalID: String(terminalId),
        token: accessToken,
        getMethod: "1",
    };

    Object.entries(fields).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
}


import { SelectSupervisor } from "./api";
import { KeyGetSupervisorsForSelect } from "./key";

export const useSelectSupervisor = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: { supervisorId: number; description: string }) =>
            SelectSupervisor(data),

        onSuccess: (response: any) => {
            // بک‌اند حتی در خطای منطقی هم HTTP 200 با isSuccess: false برمی‌گردونه
            if (response?.isSuccess) {
                toastify(
                    "success",
                    response.message || "سرپرست با موفقیت انتخاب شد"
                );

                // لیست سرپرستان رو رفرش کن (چون ظرفیت ممکنه تغییر کنه)
                queryClient.invalidateQueries({
                    queryKey: ["GetSupervisorsForSelect"],
                });
            } else {
                toastify(
                    "error",
                    response?.message || "خطا در انتخاب سرپرست"
                );
            }
        },

        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با سرور";
            toastify("error", msg);
        },
    });
};
import {
    InsertTraineeReport,
    UpdateTraineeReport,
    SendReportToSupervisor,
} from "./api";

export const useInsertTraineeReport = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: InsertTraineeReport,
        onSuccess: (response: any) => {
            if (response?.isSuccess) {
                toastify("success", response.message || "گزارش ثبت شد");
                queryClient.invalidateQueries({ queryKey: ["GetReports"] });
            } else {
                toastify("error", response?.message || "خطا در ثبت گزارش");
            }
        },
        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با سرور";
            toastify("error", msg);
        },
    });
};

export const useUpdateTraineeReport = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: UpdateTraineeReport,
        onSuccess: (response: any) => {
            if (response?.isSuccess) {
                toastify("success", response.message || "گزارش ویرایش شد");
                queryClient.invalidateQueries({ queryKey: ["GetReports"] });
                queryClient.invalidateQueries({ queryKey: ["GetTraineeReport"] });
            } else {
                toastify("error", response?.message || "خطا در ویرایش گزارش");
            }
        },
        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با سرور";
            toastify("error", msg);
        },
    });
};

export const useSendReportToSupervisor = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: SendReportToSupervisor,
        onSuccess: (response: any) => {
            if (response?.isSuccess) {
                toastify("success", response.message || "گزارش ارسال شد");
                queryClient.invalidateQueries({ queryKey: ["GetReports"] });
            } else {
                toastify("error", response?.message || "خطا در ارسال گزارش");
            }
        },
        onError: (error: any) => {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "خطا در ارتباط با سرور";
            toastify("error", msg);
        },
    });
};