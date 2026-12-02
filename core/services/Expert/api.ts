import api from "@/core/config/api";

export const GetTraineesForConfirm = async (data: {
    pageIndex?: number;
    take?: number;
    totalCount?: number;
    traineeName?: string;
    supervisorName?: string;
    fromStartDate?: string;
    toStartDate?: string;
    duration?: number;
}) => {
    try {
        const body = {
            pageIndex: data.pageIndex ?? 1,
            take: data.take ?? 10,
            // totalCount: data.totalCount ?? 0,
            // traineeName: data.traineeName ?? "",
            // supervisorName: data.supervisorName ?? "",
            // fromStartDate: data.fromStartDate ?? "",
            // toStartDate: data.toStartDate ?? "",
            // duration: data.duration ?? 0,
        };
        const res = await api.post("Expert/GetTraineesForConfirm", body);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Expert/GetTraineesForConfirm:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};

export const ConfirmTrainee = async (data: {
    supervisorTraineeId: number;
    description: string;
    isConfirm: boolean;
}) => {
    try {
        const res = await api.post("Expert/ConfirmTrainee", data);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Expert/ConfirmTrainee:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};

export const GetTraineeList = async (data: {
    pageIndex?: number;
    take?: number;
    totalCount?: number;
    nationalCode?: string;
    requestNo?: string;
    licenseNumber?: string;
    orderStatus?: number;
}) => {
    try {
        const body = {
            pageIndex: data.pageIndex ?? 1,
            take: data.take ?? 20,
            // totalCount: data.totalCount ?? 0,
            // nationalCode: data.nationalCode ?? "",
            // requestNo: data.requestNo ?? "",
            // licenseNumber: data.licenseNumber ?? "",
            // orderStatus: data.orderStatus ?? 0,
        };
        const res = await api.post("Expert/GetTraineeList", body);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Expert/GetTraineeList:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};