export interface LegalAssignment {
    id: string;
    competence: string;
    fields: string[];
    active: boolean;
}

export const COMPETENCE_OPTIONS = [
    { label: "نظارت", value: "1" },
    { label: "طراحی", value: "2" },
    { label: "مجری", value: "3" },
    { label: "آزمایشگاه", value: "4" },
];

export const FIELD_OPTIONS = [
    { label: "مهندسی مکانیک", value: "1" },
    { label: "مهندسی برق", value: "2" },
    { label: "مهندسی معماری", value: "4" },
    { label: "مهندسی عمران", value: "5" },
    { label: "شهرسازی", value: "6" },
    { label: "نقشه‌برداری", value: "7" },
    { label: "ترافیک", value: "8" },
    { label: "جوش", value: "9" },
    { label: "خاک و پی", value: "10" },
];

export const getCompetenceLabel = (value: string) =>
    COMPETENCE_OPTIONS.find((o) => o.value === value)?.label ?? value;

export const getFieldLabel = (value: string) =>
    FIELD_OPTIONS.find((o) => o.value === value)?.label ?? value;

export const uid = () => Math.random().toString(36).slice(2, 9);

/** استخراج fieldList و competenceList از assignments فعال */
export function extractLegalPayload(assignments: LegalAssignment[]) {
    const activeOnes = assignments.filter(
        (a) => a.active && a.fields.length > 0
    );

    const competenceList = Array.from(
        new Set(activeOnes.map((a) => Number(a.competence)))
    ).filter((n) => !Number.isNaN(n) && n > 0);

    const fieldList = Array.from(
        new Set(activeOnes.flatMap((a) => a.fields.map(Number)))
    ).filter((n) => !Number.isNaN(n) && n > 0);

    return { fieldList, competenceList };
}