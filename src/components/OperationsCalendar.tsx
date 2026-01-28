import { useState } from "react";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

// Types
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
  onShiftClick?: (
    shift: ShiftSchedule,
    date: string,
    site: SiteSchedule
  ) => void;
  onDateCellClick?: (date: string, site: SiteSchedule) => void;
}

export const OperationsCalendar = ({
  sites,
  startDate = new Date(),
  onSiteChange,
  onShiftClick,
  onDateCellClick,
}: OperationsCalendarProps) => {
  const [currentWeekStart, setCurrentWeekStart] = useState(startDate);
  const [selectedSite, setSelectedSite] = useState<string>("all");

  // Generate week dates
  const getWeekDates = (start: Date) => {
    const dates = [];
    const weekStart = new Date(start);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay() + 1); // Start from Monday

    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates(currentWeekStart);

  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
    });
  };

  // Format date key for data lookup
  const getDateKey = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  // Navigate weeks
  const goToPreviousWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };

  // Get week range display
  const getWeekRange = () => {
    const start = weekDates[0];
    const end = weekDates[6];
    return `${start.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })} - ${end.toLocaleDateString("en-US", {
      day: "numeric",
    })}, ${end.getFullYear()}`;
  };

  // Filter sites based on selection
  const filteredSites =
    selectedSite === "all"
      ? sites
      : sites.filter((site) => site.siteId === selectedSite);

  const handleSiteChange = (value: string) => {
    setSelectedSite(value);
    if (onSiteChange) {
      onSiteChange(value);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <Select value={selectedSite} onValueChange={handleSiteChange}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select Site" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sites</SelectItem>
            {sites.map((site) => (
              <SelectItem key={site.siteId} value={site.siteId}>
                {site.siteName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPreviousWeek}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium min-w-[200px] text-center">
            {getWeekRange()}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={goToNextWeek}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#29CC39] rounded"></div>
            <span className="text-sm">Published</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#FFCB33] rounded"></div>
            <span className="text-sm">Un Published</span>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[#EEEFF2] bg-gray-50">
                <th className="p-3 text-left font-semibold text-sm min-w-[180px] sticky left-0 bg-gray-50 z-10 border-r border-[#EEEFF2]">
                  Sites
                </th>
                {weekDates.map((date, index) => (
                  <th
                    key={index}
                    className="p-3 text-center font-semibold text-sm min-w-[120px] border-l border-[#EEEFF2]"
                  >
                    {formatDate(date)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredSites.map((site) => (
                <tr key={site.siteId} className="border-b border-[#EEEFF2]">
                  <td className="p-3 sticky left-0 bg-white z-10 border-r border-[#EEEFF2]">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={site.siteAvatar}
                          alt={site.siteName}
                        />
                        <AvatarFallback>
                          {site.siteName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm">
                          {site.siteName}
                        </div>
                        <div className="text-xs text-gray-500">
                          {site.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  {weekDates.map((date, dateIndex) => {
                    const dateKey = getDateKey(date);
                    const shifts = site.schedules[dateKey] || [];

                    return (
                      <td
                        key={dateIndex}
                        className={`py-2 align-top border-l border-[#EEEFF2] min-h-[80px] px-0 ${
                          shifts.length === 0 && onDateCellClick
                            ? "cursor-pointer hover:bg-gray-50"
                            : ""
                        }`}
                        onClick={() =>
                          shifts.length === 0 &&
                          onDateCellClick &&
                          onDateCellClick(dateKey, site)
                        }
                      >
                        <div className="space-y-1">
                          {shifts.map((shift) => {
                            const isStartDay = dateKey === shift.startDate;
                            const isEndDay = dateKey === shift.endDate;
                            const isMultiDay =
                              shift.startDate !== shift.endDate;
                            const isCompactMode = shifts.length > 1;

                            return (
                              <div
                                key={shift.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onShiftClick &&
                                    onShiftClick(shift, dateKey, site);
                                }}
                                className={`cursor-pointer p-1.5 border border-[#EEEFF2] relative z-10 flex flex-col justify-between ${
                                  isCompactMode
                                    ? "min-h-[38px]"
                                    : "min-h-[64px]"
                                } ${
                                  shift.status === "published"
                                    ? "bg-[#F4FDF5] border-l-[#29CC39]"
                                    : "bg-[#FFF9E6] border-l-[#FFCB33]"
                                } ${
                                  isMultiDay
                                    ? isStartDay
                                      ? "ml-2 rounded-l-md border-r-0 border-l-2"
                                      : isEndDay
                                      ? "mr-2 rounded-r-md border-l-0"
                                      : "rounded-none border-x-0"
                                    : "mx-2 rounded-md border-l-2"
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex gap-1 items-center flex-wrap">
                                    {(!isMultiDay || isStartDay) && (
                                      <Badge
                                        className={`text-[10px] px-1.5 py-0 rounded-full font-bold ${
                                          shift.status === "published"
                                            ? "bg-[#29CC39] hover:bg-[#29CC39]/90"
                                            : "bg-[#FFCB33] hover:bg-[#FFCB33]/90"
                                        } text-white border-0`}
                                      >
                                        {shift.startTime}
                                      </Badge>
                                    )}
                                    {(!isMultiDay || isEndDay) && (
                                      <Badge
                                        className={`text-[10px] px-1.5 py-0 rounded-full font-bold ${
                                          shift.status === "published"
                                            ? "bg-[#29CC39] hover:bg-[#29CC39]/90"
                                            : "bg-[#FFCB33] hover:bg-[#FFCB33]/90"
                                        } text-white border-0`}
                                      >
                                        {shift.endTime}
                                      </Badge>
                                    )}
                                  </div>

                                  {!isCompactMode && (
                                    <div
                                      className={`text-[11px] font-bold text-gray-900 truncate ${
                                        !isStartDay && isMultiDay
                                          ? "invisible"
                                          : ""
                                      }`}
                                    >
                                      {shift.shiftCode}
                                    </div>
                                  )}
                                </div>

                                {!isCompactMode && (
                                  <div
                                    className={`flex items-center gap-1 text-[10px] font-medium text-gray-500 ${
                                      !isStartDay && isMultiDay
                                        ? "invisible"
                                        : ""
                                    }`}
                                  >
                                    <Users className="h-3 w-3" />
                                    <span>
                                      {shift.assignedCount}/
                                      {shift.requiredCount}
                                    </span>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
