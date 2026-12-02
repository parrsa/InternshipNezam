export const KeyGetInfoTrainee = () => ["GetInfoTrainee"]
export const KeyGetSupervisorsForSelect = (params?: any) =>
    ["GetSupervisorsForSelect", params];
export const KeySelectSupervisor = () => ["SelectSupervisor"];
export const KeyGetReports = (traineeId: number) => ["GetReports", traineeId];
export const KeyGetTraineeReport = (id: number) => ["GetTraineeReport", id];