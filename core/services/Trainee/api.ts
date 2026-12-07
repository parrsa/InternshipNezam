import api from "@/core/config/api";

export const GetInfoTrainee = async () => {
    try {
        const res = await api.get("Trainee/GetInfo");
        return res.data;
    } catch (err) {
        console.error("Failed to fetch Trainee/GetRealInfo:", err);
        throw err;
    }
};

export const RegistrationTrainee = async (data: any) => {
    try {
        const res = await api.post("Trainee/Registration", data);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/Registration:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};


export const PaymentTrainee = async (
    traineeId: number,
    competences: number[],
) => {
    try {
        const res = await api.post(
            `Trainee/Payment?traineeId=${traineeId}`,
            competences,
        );
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/Payment:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};

export const VerifyPaymentTrainee = async (data: {
    terminalId: number;
    invoiceId: string;
    amount: number;
    cardnumber: string;
    payload: string;
    hash: string;
    rrn: string;
    traceNumber: string;
    digitalReceipt: string;
    datePaid: string;
    respCode: string;
    respMsg: string;
    issuerBan: string;
}) => {
    try {
        const res = await api.post("Trainee/VerifyPaymrnt", data);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/VerifyPaymrnt:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};

export const SelectSupervisor = async (data: {
    supervisorId: number;
    description: string;
}) => {
    try {
        const res = await api.post("Trainee/SelectSupervisor", data);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/SelectSupervisor:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};

export const GetSupervisorsForSelect = async (data: {
    pageIndex: number;
    take: number;
    nationalCode: string;
    licenseNumber: string;
}) => {
    try {
        const res = await api.post("Trainee/GetSupervisorsForSelect", data);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/GetSupervisorsForSelect:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};

// ============ Reports ============

export const GetReports = async (traineeId: number) => {
    try {
        const res = await api.get(`Trainee/GetReports/${traineeId}`);
        return res.data;
    } catch (err: any) {
        console.error("Failed to get Trainee/GetReports:", err);
        throw err;
    }
};

export const GetTraineeReport = async (id: number) => {
    try {
        const res = await api.get(`Trainee/GetTraineeReport/${id}`);
        return res.data;
    } catch (err: any) {
        console.error("Failed to get Trainee/GetTraineeReport:", err);
        throw err;
    }
};

export const InsertTraineeReport = async (payload: {
    TraineeId: number;
    Month: number;
    FileName?: string;
    File?: File | null;
    Description?: string;
    SkillStatement?: string;
    LegalStatement?: string;
    WorkingTime?: number;
}) => {
    try {
        const form = new FormData();
        form.append("TraineeId", String(payload.TraineeId));
        form.append("Month", String(payload.Month));
        if (payload.FileName) form.append("FileName", payload.FileName);
        if (payload.File) form.append("File", payload.File);
        if (payload.Description) form.append("Description", payload.Description);
        if (payload.SkillStatement)
            form.append("SkillStatement", payload.SkillStatement);
        if (payload.LegalStatement)
            form.append("LegalStatement", payload.LegalStatement);
        if (payload.WorkingTime !== undefined)
            form.append("WorkingTime", String(payload.WorkingTime));

        const res = await api.post("Trainee/InsertTraineeReport", form, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/InsertTraineeReport:", err);
        throw err;
    }
};

export const UpdateTraineeReport = async (payload: {
    Id: number;
    Description?: string;
    FileName: string;        // ← اجباری
    SkillStatement?: string;
    LegalStatement?: string;
    WorkingTime?: number;
    File?: File | null;
}) => {
    try {
        const form = new FormData();
        form.append("Id", String(payload.Id));
        form.append("FileName", payload.FileName);   // ← همیشه
        if (payload.Description !== undefined)
            form.append("Description", payload.Description);
        if (payload.SkillStatement)
            form.append("SkillStatement", payload.SkillStatement);
        if (payload.LegalStatement)
            form.append("LegalStatement", payload.LegalStatement);
        if (payload.WorkingTime !== undefined)
            form.append("WorkingTime", String(payload.WorkingTime));
        if (payload.File) form.append("File", payload.File);

        const res = await api.post("Trainee/UpdateTraineeReport", form, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/UpdateTraineeReport:", err);
        throw err;
    }
};
export const SendReportToSupervisor = async (payload: {
    traineeReportId: number;
    status: number;
    description: string;
}) => {
    try {
        const res = await api.post("Trainee/SendReportToSupervisor", payload);
        return res.data;
    } catch (err: any) {
        console.error("Failed to post Trainee/SendReportToSupervisor:", err);
        throw err;
    }
};

// لینک دانلود فایل
export const DownloadReportUrl = (fileName: string) =>
    `${api.defaults.baseURL}/Trainee/DownloadReport/${fileName}`;



// ============ Download ============

/**
 * دانلود فایل گزارش
 * طبق Swagger: GET /api/Trainee/DownloadReport/{id}
 * @param reportId - شناسه‌ی گزارش
 */
export const DownloadReport = async (reportId: number) => {
    try {
        const res = await api.get(`Trainee/DownloadReport/${reportId}`, {
            responseType: "blob",
        });
        return res.data;
    } catch (err: any) {
        console.error("Failed to get Trainee/DownloadReport:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};