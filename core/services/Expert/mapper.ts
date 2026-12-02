import { TraineeForConfirmApiItem } from "./types";

// چون API فعلی فیلدهای university, major, period, buy, presence, Date رو نمی‌ده
// اینجا placeholder می‌ذاریم. اگه بک‌اند اضافه کرد، فقط این مپر رو آپدیت کن.
export interface TraineeRow {
    id: number;
    traineeName: string;
    supervisorName: string;
    startDate: string;
    status: number;
    statusName: string;
    duration: number;
    trainingCourse: string;
}

export function mapApiToTraineeRow(item: TraineeForConfirmApiItem): TraineeRow {
    return {
        id: item.id,
        traineeName: item.traineeName,
        supervisorName: item.supervisorName,
        startDate: item.startDate,
        status: item.status,
        statusName: item.statusName,
        duration: item.duration,
        trainingCourse: item.trainingCourse,
    };
}

import { TraineeListItemApi } from "./types";

export interface TraineeRowItem {
    id: number;
    name: string;
    initial: string;
    nationalCode: string;
    phoneNumber: string;
    degree: number;
    field: number;
    duration: number;
    base: number;
    haveLicense: boolean;
    licenseNumber: string;
}

export function mapApiToTraineeRowItem(
    item: TraineeListItemApi
): TraineeRowItem {
    const name = `${item.firstName} ${item.lastName}`.trim();
    return {
        id: item.id,
        name,
        initial: name.charAt(0) || "-",
        nationalCode: item.nationalCode,
        phoneNumber: item.phoneNumber,
        degree: item.degree,
        field: item.field,
        duration: item.duration,
        base: item.base,
        haveLicense: item.haveLicense,
        licenseNumber: item.licenseNumber,
    };
}