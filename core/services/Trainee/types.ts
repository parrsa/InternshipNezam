export interface TraineeReportItem {
    id: number;
    month: number;
    monthTitle: string;
    description: string;
    statusTitle: string;
    createDate: string;
    reportCode: string;
    fileName: string | null;
    skillStatement: string;
    legalStatement: string;
    workingTime: number;
}

export interface TraineeReportDetail {
    id: number;
    description: string;
    fileName: string | null;
    skillStatement: string;
    legalStatement: string;
    workingTime: number;
    file: any;
}

export interface InsertReportPayload {
    TraineeId: number;
    Month: number;
    FileName?: string;
    File?: File | null;
    Description?: string;
    SkillStatement?: string;
    LegalStatement?: string;
    WorkingTime?: number;
}

export interface UpdateReportPayload {
    Id: number;
    Description?: string;
    FileName?: string;
    SkillStatement?: string;
    LegalStatement?: string;
    WorkingTime?: number;
    File?: File | null;
}

export interface SendReportPayload {
    traineeReportId: number;
    status: number;
    description: string;
}