"use client"

import React from "react"
import { CheckCircle2, Clock, FileText, AlertTriangle, Calendar } from "lucide-react"

export default function AdvancedStatusPage({ onBack }) {
  const stages = [
    {
      name: "District Level",
      status: "completed",
      details: "Verified all submitted documents and approved at district office.",
      date: "2024-01-15",
      estimatedDays: null,
    },
    {
      name: "Social Welfare",
      status: "in-progress",
      details: "Pending verification from social welfare authorities.",
      date: "2024-01-18",
      estimatedDays: 3,
    },
    {
      name: "DDO Office",
      status: "pending",
      details: "Disbursement approval awaiting at DDO office.",
      date: null,
      estimatedDays: 7,
    },
    {
      name: "Funds Distributed",
      status: "pending",
      details: "Funds not yet transferred to beneficiary account.",
      date: null,
      estimatedDays: 2,
    },
  ]

  const getStatusConfig = (status) => {
  const configs = {
    completed: {
      bgColor: "bg-emerald-500",
      borderColor: "border-emerald-500",
      textColor: "text-emerald-600",
      bgLight: "bg-emerald-50",
      icon: CheckCircle2,
      label: "✅ Completed",
      pulse: false,
    },
    "in-progress": {
      bgColor: "bg-amber-500",
      borderColor: "border-amber-500",
      textColor: "text-amber-600",
      bgLight: "bg-amber-50",
      icon: Clock,
      label: "⏳ In Progress",
      pulse: true,
    },
    pending: {
      bgColor: "bg-slate-400",
      borderColor: "border-slate-400",
      textColor: "text-slate-500",
      bgLight: "bg-slate-50",
      icon: FileText,
      label: "⌛ Pending",
      pulse: false,
    },
    rejected: {
      bgColor: "bg-red-500",
      borderColor: "border-red-500",
      textColor: "text-red-600",
      bgLight: "bg-red-50",
      icon: AlertTriangle,
      label: "❌ Rejected",
      pulse: false,
    },
  }
  return configs[status]
}

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-slate-200 text-slate-700 rounded-md hover:bg-slate-300"
        >
          ← Back to Tracker
        </button>

        <div className="bg-white shadow-xl border border-slate-200 p-8 rounded-xl">
          <h2 className="text-xl font-semibold text-slate-800 mb-8">Application Timeline</h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-amber-400 to-slate-300"></div>

            {stages.map((stage, index) => {
              const config = getStatusConfig(stage.status)
              const IconComponent = config.icon
              return (
                <div key={index} className="relative flex items-start mb-12 last:mb-0">
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className={`w-12 h-12 rounded-full border-4 ${config.borderColor} ${config.bgColor} flex items-center justify-center shadow-lg ${
                        config.pulse ? "animate-pulse" : ""
                      }`}
                    >
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="ml-6 flex-1">
                    <div
                      className={`p-6 ${config.bgLight} border border-opacity-20 ${config.borderColor} rounded-lg transition-all duration-200 hover:shadow-md`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-800 mb-1">{stage.name}</h3>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.textColor} bg-white border ${config.borderColor}`}
                          >
                            {config.label}
                          </span>
                        </div>
                        {(stage.date || stage.estimatedDays) && (
                          <div className="text-right text-sm text-slate-500">
                            {stage.date ? (
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {new Date(stage.date).toLocaleDateString()}
                              </div>
                            ) : stage.estimatedDays ? (
                              <div className={`px-2 py-1 rounded text-xs ${config.textColor} bg-white`}>
                                Est. {stage.estimatedDays} days
                              </div>
                            ) : null}
                          </div>
                        )}
                      </div>
                      <p className="text-slate-600 leading-relaxed">{stage.details}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
            <Clock className="w-4 h-4" />
            Status updates every 24 hours
          </div>
        </div>
      </div>
    </div>
  )
}
