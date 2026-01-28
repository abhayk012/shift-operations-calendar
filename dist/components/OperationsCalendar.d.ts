export interface ShiftSchedule {
    id: string;
    shiftCode: string;
    startTime: string;
    endTime: string;
    startDate: string;
    endDate: string;
    assignedCount: number;
    requiredCount: number;
    status: "published" | "unpublished";
}
export interface SiteSchedule {
    siteId: string;
    siteName: string;
    siteAvatar?: string;
    location: string;
    schedules: {
        [date: string]: ShiftSchedule[];
    };
}
export interface OperationsCalendarProps {
    sites: SiteSchedule[];
    startDate?: Date;
    onSiteChange?: (siteId: string) => void;
    onShiftClick?: (shift: ShiftSchedule, date: string, site: SiteSchedule) => void;
    onDateCellClick?: (date: string, site: SiteSchedule) => void;
}
export declare const OperationsCalendar: ({ sites, startDate, onSiteChange, onShiftClick, onDateCellClick, }: OperationsCalendarProps) => import("react/jsx-runtime").JSX.Element;
