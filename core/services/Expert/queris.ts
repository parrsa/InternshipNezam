import { useQuery } from "@tanstack/react-query";
import { GetTraineesForConfirm } from "./api";
import { KeyGetTraineesForConfirm } from "./key";

export const useGetTraineesForConfirm = (params: {
    pageIndex?: number;
    take?: number;
    traineeName?: string;
    supervisorName?: string;
    fromStartDate?: string;
    toStartDate?: string;
    duration?: number;
}) => {
    return useQuery({
        queryKey: KeyGetTraineesForConfirm(params),
        queryFn: () => GetTraineesForConfirm(params),
    });
};
import { GetTraineeList } from "./api";
import { KeyGetTraineeList } from "./key";

export const useGetTraineeList = (params: {
    pageIndex?: number;
    take?: number;
    nationalCode?: string;
    requestNo?: string;
    licenseNumber?: string;
    orderStatus?: number;
}) => {
    return useQuery({
        queryKey: KeyGetTraineeList(params),
        queryFn: () => GetTraineeList(params),
    });
};
import { GetTraineeReports } from "./api";
import { KeyGetTraineeReports } from "./key";
import { ExpertTraineeReportsParams } from "./types";

export const useGetTraineeReports = (
    params: ExpertTraineeReportsParams = {}
) => {
    return useQuery({
        queryKey: KeyGetTraineeReports(params),
        queryFn: () => GetTraineeReports(params),
    });
};