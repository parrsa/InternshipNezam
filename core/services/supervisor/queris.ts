// import { useQuery } from "@tanstack/react-query";
// import { GetLegalInfo, GetRealInfo } from "./api";
// import { KeyGetLegalInfo, KeyGetRealInfo } from "./key";

// export const useGetRealInfo = () => {
//   return useQuery({
//     queryKey: KeyGetRealInfo(),
//     queryFn: () => GetRealInfo(),
//   });
// };

// export const useGetLegalInfo = () => {
//   return useQuery({
//     queryKey: KeyGetLegalInfo(),
//     queryFn: () => GetLegalInfo()
//   })
// }

// // import { useQuery } from "@tanstack/react-query";
// // import { GetRealInfo, GetLegalInfo } from "./api";
// // import { KeyGetRealInfo, KeyGetLegalInfo } from "./key";

// // export const useGetRealInfo = (options?: { enabled?: boolean }) =>
// //   useQuery({
// //     queryKey: KeyGetRealInfo(),
// //     queryFn: GetRealInfo,
// //     enabled: options?.enabled !== false,
// //     retry: false,
// //     staleTime: 0,
// //   });

// // export const useGetLegalInfo = (options?: { enabled?: boolean }) =>
// //   useQuery({
// //     queryKey: KeyGetLegalInfo(),
// //     queryFn: GetLegalInfo,
// //     enabled: options?.enabled !== false,
// //     retry: false,
// //     staleTime: 0,
// //   });
import { useQuery } from "@tanstack/react-query";
import { GetRealInfo, GetLegalInfo } from "./api";
import { KeyGetRealInfo, KeyGetLegalInfo } from "./key";

export const useGetRealInfo = (options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: KeyGetRealInfo(),
    queryFn: GetRealInfo,
    enabled: options?.enabled !== false,
    retry: false,
    staleTime: 0,
  });

export const useGetLegalInfo = (options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: KeyGetLegalInfo(),
    queryFn: GetLegalInfo,
    enabled: options?.enabled !== false,
    retry: false,
    staleTime: 0,
  });
import { GetAllTraineeForConfirm } from "./api";
import { KeyGetAllTraineeForConfirm } from "./key";

export const useGetAllTraineeForConfirm = (options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: KeyGetAllTraineeForConfirm(),
    queryFn: GetAllTraineeForConfirm,
    staleTime: 0,
  });
import { GetDashboardInfo } from "./api";
import { KeyGetDashboardInfo } from "./key";

export const useGetDashboardInfo = (id: number) => {
  return useQuery({
    queryKey: KeyGetDashboardInfo(id),
    queryFn: () => GetDashboardInfo(id),
    enabled: !!id,
  });
};
import { GetProfileInfo } from "./api";
import { KeyGetProfileInfo } from "./key";

export const useGetProfileInfo = (id: number) => {
    return useQuery({
        queryKey: KeyGetProfileInfo(id),
        queryFn: () => GetProfileInfo(id),
        enabled: !!id,
    });
};
import { GetAllSupervisors,  } from "./api";
import { KeyGetAllSupervisors } from "./key";
import { GetAllSupervisorsParams, GetAllTraineeReportsParams } from "./type";

export const useGetAllSupervisors = (params: GetAllSupervisorsParams = {}) => {
    return useQuery({
        queryKey: KeyGetAllSupervisors(params),
        queryFn: () => GetAllSupervisors(params),
        placeholderData: (prev) => prev, // هنگام تغییر صفحه، دیتای قبلی می‌مونه (بدون پرش)
    });
};
import { GetAllTraineeReports } from "./api";
import { KeyGetAllTraineeReports } from "./key";

export const useGetAllTraineeReports = (
    params: GetAllTraineeReportsParams = {}
) => {
    return useQuery({
        queryKey: KeyGetAllTraineeReports(params),
        queryFn: () => GetAllTraineeReports(params),
        enabled: params.SupervisorId != null || params.UserId != null,
    });
};