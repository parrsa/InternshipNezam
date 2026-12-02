import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ConfirmTrainee } from "./api";
import { toastify } from "@/app/components/ui/Toasts";

export const useConfirmTrainee = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: {
            supervisorTraineeId: number;
            description: string;
            isConfirm: boolean;
        }) => ConfirmTrainee(data),

        onSuccess: (response: any) => {
            if (response?.isSuccess) {
                toastify(
                    "success",
                    response.message ||
                        "درخواست با موفقیت ثبت شد"
                );
                queryClient.invalidateQueries({
                    queryKey: ["GetTraineesForConfirm"],
                });
            } else {
                toastify(
                    "error",
                    response?.message || "خطا در ثبت درخواست"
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