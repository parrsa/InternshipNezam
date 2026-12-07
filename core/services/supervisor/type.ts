export interface DashboardTrainee {
    name: string;
}

export interface SupervisorDashboardInfo {
    activeTrainees: number;
    inProgressTrainees: number;
    rejectedTrainees: number;
    approvedReports: number;
    remainCapacity: number;
    trainnees: DashboardTrainee[];
}
export interface SupervisorProject {
    title: string;
    trackingCode: string;
    fileNo: string;
    address: string | null;
    area: number;
    floorCount: number;
    startDate: string;
    competence: string;
    field: string;
    status: string;
    year: number;
}

export interface SupervisorProfileInfo {
    supervisorName: string;
    base: string;
    competence: string;
    field: string;
    workExperience: number;
    fileCV: string | null;
    projects: SupervisorProject[];
}

export interface SupervisorProfileResponse {
    data: SupervisorProfileInfo;
    isSuccess: boolean;
    message: string;
}

export interface SupervisorListItemApi {
    id: number;
    userId: string;
    memberId: string;
    fullName: string;
    nationalCode: string;
    workExperience: number;
    activeProjectCount: number;
    experienceSummery: string;
    fieldList: string;
    competence: string;
    traineSalary: number;
    traineInsurnce: boolean;
    traineHoursByWeek: number;
    traineCertificate: boolean;
    acceptanceCapacity: number;
    traineeCapacity: number;
    cvFileName: string | null;
}

export interface GetAllSupervisorsParams {
    pageIndex?: number;
    take?: number;
    totalCount?: number;
    nationalCode?: string;
    licenseNumber?: string;
    memberType?: number; // 0 = همه | 1 = حقیقی | 2 = حقوقی (طبق بک‌اند چک کن)
}

export interface GetAllSupervisorsResponse {
    data: {
        totalCount: number;
        items: SupervisorListItemApi[];
    };
    isSuccess: boolean;
    message: string;
}

export interface TraineeReportItem {
    id: number;
    month: number;
    monthTitle: string;
    statusTitle: string;
    createDate: string;
    reportCode: string;
    fileName: string | null;
    firstName: string;
    lastName: string;
    requestNo: string;
    nezamRegisterNo: string;
    field: string;
    competence: string;
    workingTime: number;
}

export interface GetAllTraineeReportsResponse {
    data: TraineeReportItem[];
    isSuccess: boolean;
    message: string;
}

export interface GetAllTraineeReportsParams {
    SupervisorId?: number;
    UserId?: string;
    FirstName?: string;
    LastName?: string;
    RequestNo?: string;
    NezamRegisterNo?: string;
    Month?: number;
    Field?: number;
    Competence?: number;
    FromCreateDate?: string;
    ToCreateDate?: string;
    Status?: number;
    PageIndex?: number;
    Take?: number;
    TotalCount?: number;
}

export interface ConfirmTraineeReportPayload {
    traineeReportId: number;
    status: number;
    description: string;
}