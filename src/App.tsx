import { useState } from "react";
import {
  OperationsCalendar,
  SiteSchedule,
} from "./components/OperationsCalendar";

const sampleSites: SiteSchedule[] = [
  {
    siteId: "1",
    siteName: "Main Office",
    location: "New York, NY",
    schedules: {
      "2026-01-26": [
        {
          id: "s1",
          shiftCode: "MORNING",
          startTime: "08:00",
          endTime: "16:00",
          startDate: "2026-01-26",
          endDate: "2026-01-26",
          assignedCount: 5,
          requiredCount: 8,
          status: "published",
        },
      ],
      "2026-01-27": [
        {
          id: "s2",
          shiftCode: "EVENING",
          startTime: "16:00",
          endTime: "00:00",
          startDate: "2026-01-27",
          endDate: "2026-01-27",
          assignedCount: 3,
          requiredCount: 5,
          status: "unpublished",
        },
      ],
    },
  },
  {
    siteId: "2",
    siteName: "Data Center",
    location: "New Jersey",
    schedules: {
      "2026-01-28": [
        {
          id: "s3",
          shiftCode: "NIGHT",
          startTime: "00:00",
          endTime: "08:00",
          startDate: "2026-01-28",
          endDate: "2026-01-28",
          assignedCount: 2,
          requiredCount: 2,
          status: "published",
        },
      ],
    },
  },
];

function App() {
  const [selectedShift, setSelectedShift] = useState<any>(null);
  const [createShiftData, setCreateShiftData] = useState<any>(null);

  return (
    <div className="p-8 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-3xl font-extrabold mb-8 text-[#03353B] tracking-tight">
        Operations Calendar Library Demo
      </h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <OperationsCalendar
          sites={sampleSites}
          startDate={new Date("2026-01-26")}
          onShiftClick={(shift, date, site) => {
            console.log("Shift clicked:", shift, date, site);
            setSelectedShift({ shift, date, site });
          }}
          onDateCellClick={(date, site) => {
            console.log("Empty cell clicked:", date, site);
            setCreateShiftData({ date, site });
          }}
        />
      </div>

      {/* View Shift Details Modal */}
      {selectedShift && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-300 border-t-8 border-[#03353B]">
            <h2 className="text-2xl font-bold mb-6 flex justify-between items-center text-[#03353B]">
              Shift Details
              <button
                onClick={() => setSelectedShift(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </h2>
            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-medium text-gray-500">Site</span>
                <span className="font-bold text-gray-900">
                  {selectedShift.site.siteName}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-medium text-gray-500">Shift Code</span>
                <span className="font-bold text-gray-900">
                  {selectedShift.shift.shiftCode}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-medium text-gray-500">Time</span>
                <span className="font-bold text-gray-900">
                  {selectedShift.shift.startTime} -{" "}
                  {selectedShift.shift.endTime}
                </span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="font-medium text-gray-500">Status</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    selectedShift.shift.status === "published"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {selectedShift.shift.status}
                </span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="font-medium text-gray-500">Guards</span>
                <span className="font-bold text-gray-900">
                  {selectedShift.shift.assignedCount} /{" "}
                  {selectedShift.shift.requiredCount}
                </span>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button
                className="flex-1 py-3 bg-[#03353B] text-white font-bold rounded-xl hover:bg-opacity-90 transition-all shadow-md active:scale-95"
                onClick={() => {
                  alert(`Editing shift: ${selectedShift.shift.shiftCode}`);
                  setSelectedShift(null);
                }}
              >
                Edit Shift
              </button>
              <button
                className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all active:scale-95"
                onClick={() => setSelectedShift(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Shift Modal */}
      {createShiftData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-300 border-t-8 border-blue-600">
            <h2 className="text-2xl font-bold mb-2 flex justify-between items-center text-blue-600">
              Create New Shift
              <button
                onClick={() => setCreateShiftData(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Assigning to{" "}
              <span className="font-semibold">
                {createShiftData.site.siteName}
              </span>{" "}
              for {createShiftData.date}
            </p>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Shift Template
                </label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none appearance-none cursor-pointer">
                  <option>MORNING (08:00 - 16:00)</option>
                  <option>EVENING (16:00 - 00:00)</option>
                  <option>NIGHT (00:00 - 08:00)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Required Staff
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    defaultValue={1}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
              <button
                className="flex-[2] py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
                onClick={() => {
                  alert("Shift successfully created!");
                  setCreateShiftData(null);
                }}
              >
                Create Shift
              </button>
              <button
                className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all active:scale-95"
                onClick={() => setCreateShiftData(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
