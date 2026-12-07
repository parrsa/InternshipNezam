/**
 * بر اساس طول nationalCode:
 *  - 10 رقم → شخص حقیقی
 *  - 11 رقم → شخص حقوقی
 */
export function isLegalSupervisor(nationalCode?: string | number | null): boolean {
    if (!nationalCode) return false;
    const code = String(nationalCode).trim();
    return code.length === 11;
}

export function isRealSupervisor(nationalCode?: string | number | null): boolean {
    if (!nationalCode) return false;
    const code = String(nationalCode).trim();
    return code.length === 10;
}