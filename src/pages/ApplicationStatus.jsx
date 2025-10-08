import React from "react";
import { CheckCircle2, Clock, FileText, AlertTriangle, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function ApplicationStatus() {
  // Example stages (could fetch dynamically from API)
  const stages = [
    {
      name: "District Level",
      status: "completed",
      details: "Verified all submitted documents and approved at district office.",
      date: "2024-01-15",
      estimatedDays: null
    },
    {
      name: "Social Welfare",
      status: "in-progress",
      details: "Pending verification from social welfare authorities.",
      date: "2024-01-18",
      estimatedDays: 3
    },
    {
      name: "DDO Office",
      status: "pending",
      details: "Disbursement approval awaiting at DDO office.",
      date: null,
      estimatedDays: 7
    },
    {
      name: "Funds Distributed",
      status: "pending",
      details: "Funds not yet transferred to beneficiary account.",
      date: null,
      estimatedDays: 2
    },
  ];

  const getStatusConfig = (status) => {
    const configs = {
      completed: {
        borderColor: "border-emerald-600",
        bgColor: "bg-emerald-600",
        icon: CheckCircle2,
        pulse: false
      },
      "in-progress": {
        borderColor: "border-amber-500",
        bgColor: "bg-amber-500",
        icon: Clock,
        pulse: true
      },
      pending: {
        borderColor: "border-slate-400",
        bgColor: "bg-slate-400",
        icon: FileText,
        pulse: false
      },
      rejected: {
        borderColor: "border-red-600",
        bgColor: "bg-red-600",
        icon: AlertTriangle,
        pulse: false
      },
    };
    return configs[status];
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-black mb-8 border-b-2 border-black pb-2">
          Application Status
        </h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-400"></div>

          {stages.map((stage, index) => {
            const config = getStatusConfig(stage.status);
            const IconComponent = config.icon;

            return (
              <div key={index} className="relative flex items-start mb-10 last:mb-0">
                {/* Status Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={`w-12 h-12 rounded-full border-4 ${config.borderColor} ${config.bgColor} flex items-center justify-center ${config.pulse ? "animate-pulse" : ""
                      }`}
                  >
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                </div>


                {/* Content */}
                <div className="ml-6 flex-1 rounded-s">
                  {/* Yellow Header */}
                  <div className="bg-yellow-300 text-black font-semibold rounded-s px-4 py-2 text-sm uppercase border border-black">
                    {stage.name}
                  </div>

                  {/* Details */}
                  <div className="border border-gray-400 border-t-0 px-4 py-3 text-sm text-black">
                    <p>{stage.details}</p>
                    {stage.date && (
                      <p className="mt-2 flex items-center text-xs text-gray-700">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(stage.date).toLocaleDateString()}
                      </p>
                    )}
                    {stage.estimatedDays && !stage.date && (
                      <p className="mt-2 text-xs text-gray-700">
                        Estimated: {stage.estimatedDays} days
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center">
          <Link
            to="/advanced-status"
            className="px-6 py-3 bg-yellow-400 text-black font-semibold border border-black hover:bg-yellow-500"
          >
            Check Advanced Status
          </Link>
        </div>
      </div>
    </div>
  );
}
