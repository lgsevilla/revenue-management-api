import { WeekRow } from "./models";
import { config } from "./data";

export function isSunday(dateStr: string): boolean {
    const d = new Date(dateStr);
    return d.getDay() === 0;
}

export function enrichWeek(row: WeekRow) {
    const actual = row.actualRevenue ?? 0;
    const revenuePerFte = row.revenuePerFte ?? 0;

    const revenueToTarget = row.targetRevenue - actual;

    const fteToTarget = 
        revenuePerFte > 0
            ? Math.ceil(revenueToTarget / revenuePerFte)
            : 0;

    return {
        ...row,
        openOrders: row.openOrders ?? 0,
        revenueToTarget,
        fteToTarget,
        market: config.market,
        region: config.region
    };
}

export function latestSundayISO(today = new Date()): string {
    const d = new Date(today);
    const day = d.getDay(); // 0 = Sunday
    d.setDate(d.getDate() - day);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
}