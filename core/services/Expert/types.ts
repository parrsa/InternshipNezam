export interface TraineeForConfirmApiItem {
    id: number;
    traineeName: string;
    supervisorName: string;
    startDate: string;
    status: number;
    statusName: string;
    duration: number;
    trainingCourse: string;
}

export interface TraineesForConfirmResponse {
    data: TraineeForConfirmApiItem[];
    isSuccess: boolean;
    message: string;
}
export interface TraineeListItemApi {
    fldMemberId: number;
    memberId: string;
    id: number;
    firstName: string;
    lastName: string;
    nationalCode: string;
    nezamRegisterNo: string;
    phoneNumber: string;
    birthDate: string;
    address: string;
    requestNo: string | null;
    degree: number;
    field: number;
    duration: number;
    haveLicense: boolean;
    competences: number[];
    base: number;
    licenseNumber: string;
    licenseYear: number | null;
    userId: string;
    step: number | null;
}

export interface TraineeListResponse {
    data: {
        totalCount: number;
        items: TraineeListItemApi[];
    };
    isSuccess: boolean;
    message: string;
}

export interface OrgDashboardInfo {
    totalTrainees: number;
    activeSupervisors: number;
    coursesCount: number;
    certificatesCount: number;
}

export interface ExpertTraineeReportItem {
    id: number;
    supervisorId: number;
    traineeId: number;
    month: number;
    monthTitle: string;
    statusTitle: string;
    createDate: string;
    reportCode: string;
    fileName: string | null;
    traineName: string;
    supervisorName: string;
    field: string;
    competence: string;
}

export interface ExpertTraineeReportsResponse {
    data: ExpertTraineeReportItem[];
    isSuccess: boolean;
    message: string;
}

export interface ExpertTraineeReportsParams {
    TraineeName?: string;
    SupervisorName?: string;
    FromDate?: string;
    ToDate?: string;
    Month?: number;
    Status?: number;
    PageIndex?: number;
    Take?: number;
    TotalCount?: number;
}