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