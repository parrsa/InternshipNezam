// import api from "@/core/config/api";

// export interface RealSupervisorInfoResponse {
//   data: {
//     fldMemberId: number;
//     memberId: string;
//     id: number;
//     firstName: string;
//     lastName: string;
//     nationalCode: string;
//     licenseNumber: string;
//     phoneNumber: string;
//     birthDate: string;
//     birthPlace: string | null;
//     nezamRegisterCode: string;
//     address: string;
//     competenceList: number[];
//     field: number;
//     licenseBase: number;
//     workExperience: number;
//     activeProjectCount: number;
//     licenseYear: number;
//     experienceSummery: string | null;
//     traineSalary: number;
//     traineInsurnce: boolean;
//     traineHoursByWeek: number;
//     traineCertificate: boolean;
//     acceptanceCapacity: number;
//     assignedCapacity: number;
//     minHoursByMonth: number;
//     userId: string;
//   };
//   isSuccess: boolean;
//   message: string;
// }

// export const GetRealInfo = async (): Promise<RealSupervisorInfoResponse> => {
//   try {
//     const res = await api.get("Supervisor/GetRealInfo");
//     return res.data;
//   } catch (err) {
//     console.error("Failed to fetch Supervisor/GetRealInfo:", err);
//     throw err;
//   }
// };

// export interface RealRegistrationPayload {
//   fldMemberId: number;
//   memberId: string;
//   id: number;
//   firstName: string;
//   lastName: string;
//   nationalCode: string;
//   licenseNumber: string;
//   phoneNumber: string;
//   birthDate: string;
//   birthPlace: string;
//   nezamRegisterCode: string;
//   address: string;
//   competenceList: number[];
//   field: number;
//   licenseBase: number;
//   workExperience: number;
//   activeProjectCount: number;
//   licenseYear: number;
//   experienceSummery: string;
//   traineSalary: number;
//   traineInsurnce: boolean;
//   traineHoursByWeek: number;
//   traineCertificate: boolean;
//   acceptanceCapacity: number;
//   assignedCapacity: number;
//   minHoursByMonth: number;
//   userId: string;
// }

// export const RealRegistration = async (data: RealRegistrationPayload) => {
//   try {
//     const res = await api.post("Supervisor/RealRegistration", data);
//     return res.data;
//   } catch (err: any) {
//     console.error("❌ RealRegistration failed:", {
//       status: err?.response?.status,
//       data: err?.response?.data,
//       message: err?.message,
//       code: err?.code,
//     });
//     throw err;
//   }
// };
// export const GetLegalInfo = async () => {
//   try {
//     const res = await api.get("Supervisor/GetLegalInfo")
//     return res.data
//   } catch (err) {
//     throw err
//   }
// }



import api from "@/core/config/api";
import { ConfirmTraineeReportPayload, GetAllSupervisorsParams, GetAllSupervisorsResponse, GetAllTraineeReportsParams, GetAllTraineeReportsResponse, SupervisorProfileResponse } from "./type";

export interface RealSupervisorInfoResponse {
  data: {
    fldMemberId: number;
    memberId: string;
    id: number;
    firstName: string;
    lastName: string;
    nationalCode: string;
    licenseNumber: string;
    phoneNumber: string;
    birthDate: string;
    birthPlace: string | null;
    nezamRegisterCode: string;
    address: string;
    competenceList: number[];
    field: number;
    licenseBase: number;
    workExperience: number;
    activeProjectCount: number;
    licenseYear: number;
    experienceSummery: string | null;
    traineSalary: number;
    traineInsurnce: boolean;
    traineHoursByWeek: number;
    traineCertificate: boolean;
    acceptanceCapacity: number;
    assignedCapacity: number;
    minHoursByMonth: number;
    userId: string;
  };
  isSuccess: boolean;
  message: string;
}

export const GetRealInfo = async (): Promise<RealSupervisorInfoResponse> => {
  try {
    const res = await api.get("Supervisor/GetRealInfo");
    return res.data;
  } catch (err) {
    console.error("Failed to fetch Supervisor/GetRealInfo:", err);
    throw err;
  }
};
export interface RealRegistrationPayload {
  fldMemberId?: number;
  memberId?: string;
  id?: number;
  firstName: string;
  lastName: string;
  nationalCode: string;
  licenseNumber: string;
  phoneNumber: string;
  birthDate: string;
  birthPlace: string;
  nezamRegisterCode?: string;
  address?: string;
  competenceList: number[];
  field: number;
  licenseBase: number;
  workExperience: number;
  activeProjectCount: number;
  licenseYear: number;
  experienceSummery?: string;
  traineSalary: number;
  traineInsurnce: boolean;
  traineHoursByWeek: number;
  traineeCertificate: boolean;
  acceptanceCapacity: number;
  traineeCapacity: number;
  userId?: string;
  cvFile?: File;
}

export const RealRegistration = async (data: any) => {
  try {
    const formData = new FormData();

    formData.append("FldMemberId", String(data.fldMemberId ?? 0));
    formData.append(
      "MemberId",
      data.memberId ?? "00000000-0000-0000-0000-000000000000"
    );
    formData.append("Id", String(data.id ?? 0));
    formData.append("FirstName", data.firstName ?? "");
    formData.append("LastName", data.lastName ?? "");
    formData.append("NationalCode", data.nationalCode ?? "");
    formData.append("LicenseNumber", data.licenseNumber ?? "");
    formData.append("PhoneNumber", data.phoneNumber ?? "");
    formData.append("BirthDate", data.birthDate ?? "");
    formData.append("BirthPlace", data.birthPlace ?? "");
    if (data.nezamRegisterCode)
      formData.append("NezamRegisterCode", data.nezamRegisterCode);
    if (data.address) formData.append("Address", data.address);

    (data.competenceList ?? []).forEach((c: any) =>
      formData.append("CompetenceList", String(c))
    );

    formData.append("Field", String(data.field ?? 0));
    formData.append("LicenseBase", String(data.licenseBase ?? 0));
    formData.append("WorkExperience", String(data.workExperience ?? 0));
    formData.append(
      "ActiveProjectCount",
      String(data.activeProjectCount ?? 0)
    );
    formData.append("LicenseYear", String(data.licenseYear ?? 0));
    if (data.experienceSummery)
      formData.append("ExperienceSummery", data.experienceSummery);

    formData.append("TraineSalary", String(data.traineSalary ?? 0));
    formData.append("TraineInsurnce", String(!!data.traineInsurnce));
    formData.append(
      "TraineHoursByWeek",
      String(data.traineHoursByWeek ?? 0)
    );
    formData.append("TraineCertificate", String(!!data.traineCertificate));
    formData.append(
      "AcceptanceCapacity",
      String(data.acceptanceCapacity ?? 0)
    );
    formData.append("TraineeCapacity", String(data.traineeCapacity ?? 0));

    if (data.userId) formData.append("UserId", data.userId);

          if (data.cvFile) {
      formData.append("CVFile", data.cvFile);
      formData.append("CVFileName", data.cvFile.name);
    }

    const res = await api.post("Supervisor/RealRegistration", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (err: any) {
    console.error("❌ RealRegistration failed:", {
      status: err?.response?.status,
      data: err?.response?.data,
      message: err?.message,
      code: err?.code,
    });
    throw err;
  }
};
export interface LegalSupervisorInfoResponse {
  data: {
    fldMemberId: number;
    memberId: string;
    id: number;
    name: string;
    licenseNumber: string;
    nationalId: string;
    registerDate: string;
    registerPlace: string;
    phoneNumber: string;
    nezamRegisterCode: string;
    address: string;
    fieldList: number[];
    competenceList: number[];
    licenseBase: number;
    workExperience: number;
    activeProjectCount: number;
    licenseYear: number;
    experienceSummery: string | null;
    traineSalary: number;
    traineInsurnce: boolean;
    traineHoursByWeek: number;
    traineCertificate: boolean;
    acceptanceCapacity: number;
    assignedCapacity: number;
    minHoursByMonth: number;
    userId: string;
  };
  isSuccess: boolean;
  message: string;
}

export const GetLegalInfo = async (): Promise<LegalSupervisorInfoResponse> => {
  try {
    const res = await api.get("Supervisor/GetLegalInfo");
    return res.data;
  } catch (err) {
    throw err;
  }
};

export interface LegalRegistrationPayload {
  fldMemberId?: number;
  memberId?: string;
  id?: number;
  name: string;
  licenseNumber: string;
  nationalId: string;
  registerDate: string;
  registerPlace: string;
  phoneNumber: string;
  nezamRegisterCode?: string;
  address?: string;
  fieldList: number[];
  competenceList: number[];
  licenseBase: number;
  workExperience: number;
  activeProjectCount: number;
  licenseYear: number;
  experienceSummery: string;
  traineSalary: number;
  traineInsurnce: boolean;
  traineHoursByWeek: number;
  traineeCertificate: boolean;
  acceptanceCapacity: number;
  traineeCapacity: number;
  userId?: string;
  traineCertificate?: any
  cvFile?: File;
}

export const LegalRegistration = async (data: LegalRegistrationPayload) => {
  try {
    const formData = new FormData();

    formData.append("FldMemberId", String(data.fldMemberId ?? 0));
    formData.append(
      "MemberId",
      data.memberId ?? "00000000-0000-0000-0000-000000000000"
    );
    formData.append("Id", String(data.id ?? 0));
    formData.append("Name", data.name ?? "");
    formData.append("LicenseNumber", data.licenseNumber ?? "");
    formData.append("NationalId", data.nationalId ?? "");
    formData.append("RegisterDate", data.registerDate ?? "");
    formData.append("RegisterPlace", data.registerPlace ?? "");
    formData.append("PhoneNumber", data.phoneNumber ?? "");
    if (data.nezamRegisterCode)
      formData.append("NezamRegisterCode", data.nezamRegisterCode);
    if (data.address) formData.append("Address", data.address);

  
    (data.fieldList ?? []).forEach((f) =>
      formData.append("FieldList", String(f))
    );
    (data.competenceList ?? []).forEach((c) =>
      formData.append("CompetenceList", String(c))
    );

    formData.append("LicenseBase", String(data.licenseBase ?? 0));
    formData.append("WorkExperience", String(data.workExperience ?? 0));
    formData.append(
      "ActiveProjectCount",
      String(data.activeProjectCount ?? 0)
    );
    formData.append("LicenseYear", String(data.licenseYear ?? 0));
    formData.append("ExperienceSummery", data.experienceSummery ?? "");
    formData.append("TraineSalary", String(data.traineSalary ?? 0));
    formData.append("TraineInsurnce", String(!!data.traineInsurnce));
    formData.append(
      "TraineHoursByWeek",
      String(data.traineHoursByWeek ?? 0)
    );
    formData.append("TraineCertificate", String(!!data.traineCertificate));
    formData.append(
      "AcceptanceCapacity",
      String(data.acceptanceCapacity ?? 0)
    );
    formData.append("TraineeCapacity", String(data.traineeCapacity ?? 0));

    if (data.userId) formData.append("UserId", data.userId);

  
    if (data.cvFile) {
      formData.append("CVFile", data.cvFile);
      formData.append("CVFileName", data.cvFile.name);
    }

    const res = await api.post("Supervisor/LegalRegistration", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  } catch (err: any) {
    console.error("❌ LegalRegistration failed:", {
      status: err?.response?.status,
      data: err?.response?.data,
      message: err?.message,
      code: err?.code,
    });
    throw err;
  }
};

export interface TraineeForConfirmItem {
  supervisorTraineeId: number;
  traineeId: number;
  supervisorId: number;
  firstName: string;
  lastName: string;
  nationalCode: string;
  field: string;
  competences: string;
  creationDate: string;
}

export interface GetAllTraineeForConfirmResponse {
  data: TraineeForConfirmItem[];
  isSuccess: boolean;
  message: string;
}

export const GetAllTraineeForConfirm =
  async (): Promise<GetAllTraineeForConfirmResponse> => {
    try {
      const res = await api.get("Supervisor/GetAllTraineeForConfirm");
      return res.data;
    } catch (err) {
      console.error("Failed to fetch GetAllTraineeForConfirm:", err);
      throw err;
    }
  };

export interface ConfirmTraineePayload {
  supervisorTraineeId: number;
  traineeId: number;
  description: string;
  isConfirm: boolean;
}

export const ConfirmTrainee = async (data: ConfirmTraineePayload) => {
  try {
    const res = await api.post("Supervisor/ConfirmTrainee", data);
    return res.data;
  } catch (err: any) {
    console.error("❌ ConfirmTrainee failed:", {
      status: err?.response?.status,
      data: err?.response?.data,
      message: err?.message,
    });
    throw err;
  }
};


export const GetDashboardInfo = async (id: number) => {
    try {
        const res = await api.get(`Supervisor/GetDashboardInfo/${id}`);
        return res.data;
    } catch (err: any) {
        console.error("Failed to get Supervisor/GetDashboardInfo:", {
            status: err?.response?.status,
            data: err?.response?.data,
            message: err?.message,
        });
        throw err;
    }
};
export const GetProfileInfo = async (id: number): Promise<SupervisorProfileResponse> => {
  try {
      const res = await api.get(`Supervisor/GetProfileInfo/${id}`);
      return res.data;
  } catch (err: any) {
      console.error("Failed to get Supervisor/GetProfileInfo:", err);
      throw err;
  }
};
export const GetAllSupervisors = async (
  params: GetAllSupervisorsParams = {}
): Promise<GetAllSupervisorsResponse> => {
  try {
      const body = {
          pageIndex: params.pageIndex ?? 1,
          take: params.take ?? 10,
          // totalCount: params.totalCount ?? 0,
          // nationalCode: params.nationalCode ?? "",
          // licenseNumber: params.licenseNumber ?? "",
          // memberType: params.memberType ?? 0,
      };
      const res = await api.post("Supervisor/GetAllSupervisors", body);
      return res.data;
  } catch (err: any) {
      console.error("Failed to post Supervisor/GetAllSupervisors:", err);
      throw err;
  }
};

// ============ Trainee Reports ============

export const GetAllTraineeReports = async (
  params: GetAllTraineeReportsParams = {}
): Promise<GetAllTraineeReportsResponse> => {
  try {
      const query = new URLSearchParams();
      if (params.SupervisorId != null) query.set("SupervisorId", String(params.SupervisorId));
      if (params.UserId) query.set("UserId", params.UserId);
      if (params.FirstName) query.set("FirstName", params.FirstName);
      if (params.LastName) query.set("LastName", params.LastName);
      if (params.RequestNo) query.set("RequestNo", params.RequestNo);
      if (params.NezamRegisterNo) query.set("NezamRegisterNo", params.NezamRegisterNo);
      if (params.Month != null) query.set("Month", String(params.Month));
      if (params.Field != null) query.set("Field", String(params.Field));
      if (params.Competence != null) query.set("Competence", String(params.Competence));
      if (params.FromCreateDate) query.set("FromCreateDate", params.FromCreateDate);
      if (params.ToCreateDate) query.set("ToCreateDate", params.ToCreateDate);
      if (params.Status != null) query.set("Status", String(params.Status));
      if (params.PageIndex != null) query.set("PageIndex", String(params.PageIndex));
      if (params.Take != null) query.set("Take", String(params.Take));
      if (params.TotalCount != null) query.set("TotalCount", String(params.TotalCount));

      const res = await api.get(
          `Supervisor/GetAllTraineeReports?${query.toString()}`
      );
      return res.data;
  } catch (err: any) {
      console.error("Failed to get Supervisor/GetAllTraineeReports:", err);
      throw err;
  }
};

export const ConfirmTraineeReport = async (
  payload: ConfirmTraineeReportPayload
) => {
  try {
      const res = await api.post("Supervisor/ConfirmTraineeReport", payload);
      return res.data;
  } catch (err: any) {
      console.error("Failed to post Supervisor/ConfirmTraineeReport:", err);
      throw err;
  }
};