import { useState, useEffect } from "react";
import { Users, AlertTriangle, TrendingUp, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PatientCase, mockPatientCases } from "@/data/mockData";
import { cn } from "@/lib/utils";

const DoctorDashboard = () => {
  const [cases, setCases] = useState<PatientCase[]>([]);
  const [selectedSeverity, setSelectedSeverity] = useState<string>("All");

  useEffect(() => {
    // Simulate fetching data
    setCases(mockPatientCases);
  }, []);

  const filteredCases = selectedSeverity === "All" 
    ? cases 
    : cases.filter((patientCase) => patientCase.severity === selectedSeverity);

  const severityStats = {
    High: cases.filter((c) => c.severity === "High").length,
    Medium: cases.filter((c) => c.severity === "Medium").length,
    Low: cases.filter((c) => c.severity === "Low").length,
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-destructive text-destructive-foreground";
      case "Medium":
        return "bg-warning text-warning-foreground";
      case "Low":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getSeverityRowColor = (severity: string) => {
    switch (severity) {
      case "High":
        return "bg-destructive/5 border-l-4 border-l-destructive";
      case "Medium":
        return "bg-warning/5 border-l-4 border-l-warning";
      case "Low":
        return "bg-success/5 border-l-4 border-l-success";
      default:
        return "";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="healthcare-card p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-secondary rounded-xl">
              <Users className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Doctor Dashboard</h1>
              <p className="text-muted-foreground">Manage patient cases and consultations</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="healthcare-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Cases</p>
              <p className="text-2xl font-bold text-foreground">{cases.length}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="healthcare-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">High Priority</p>
              <p className="text-2xl font-bold text-destructive">{severityStats.High}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
        </div>
        <div className="healthcare-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Medium Priority</p>
              <p className="text-2xl font-bold text-warning">{severityStats.Medium}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-warning" />
          </div>
        </div>
        <div className="healthcare-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Low Priority</p>
              <p className="text-2xl font-bold text-success">{severityStats.Low}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-success" />
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="healthcare-card p-6">
        <div className="flex flex-wrap gap-2">
          {["All", "High", "Medium", "Low"].map((severity) => (
            <button
              key={severity}
              onClick={() => setSelectedSeverity(severity)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                selectedSeverity === severity
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {severity} 
              {severity !== "All" && (
                <span className="ml-1">({severityStats[severity as keyof typeof severityStats]})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Patient Cases Table */}
      <div className="healthcare-card overflow-hidden">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-xl font-semibold text-foreground">Patient Cases</h2>
          <p className="text-muted-foreground">Review and manage patient consultations</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-left p-4 font-medium text-muted-foreground">Patient</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Symptoms</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Severity</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Location</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.map((patientCase) => (
                <tr 
                  key={patientCase.id} 
                  className={cn(
                    "border-b border-border/30 hover:bg-muted/20 transition-colors",
                    getSeverityRowColor(patientCase.severity)
                  )}
                >
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-foreground">{patientCase.patientName}</p>
                      <p className="text-sm text-muted-foreground">Age: {patientCase.age}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-foreground max-w-xs">{patientCase.symptoms}</p>
                  </td>
                  <td className="p-4">
                    <Badge className={cn("rounded-full", getSeverityColor(patientCase.severity))}>
                      {patientCase.severity}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-muted-foreground">{patientCase.location}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-muted-foreground">
                      {new Date(patientCase.dateReported).toLocaleDateString('en-IN')}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;