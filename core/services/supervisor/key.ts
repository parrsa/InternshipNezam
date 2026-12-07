export const KeyGetRealInfo = () => ["SupervisorGetRealInfo"];
export const KeyGetLegalInfo = () => ["SupervisorGetLegalInfo"];

export const KeyGetAllTraineeForConfirm = () => [
  "SupervisorGetAllTraineeForConfirm",
];
export const KeyGetDashboardInfo = (id: number) => ["GetDashboardInfo", id];
export const KeyGetProfileInfo = (id: number) => ["GetProfileInfo", id];
export const KeyGetAllSupervisors = (params?: any) => [
  "GetAllSupervisors",
  params,
];
export const KeyGetAllTraineeReports = (params?: any) => [
  "GetAllTraineeReports",
  params,
];