import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { applicationsApi } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  FileText,
  ArrowLeft,
  Clock,
  Eye,
  CheckCircle2,
  XCircle,
  Sparkles,
  Building2,
  FileDown,
} from "lucide-react";
import type { ApplicationResponse, ApplicationStatus } from "../types";

const statusConfig: Record<ApplicationStatus, { icon: React.ReactNode; color: string; label: string }> = {
  pending: {
    icon: <Clock className="w-4 h-4" />,
    color: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    label: "Pending",
  },
  reviewed: {
    icon: <Eye className="w-4 h-4" />,
    color: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    label: "Reviewed",
  },
  accepted: {
    icon: <CheckCircle2 className="w-4 h-4" />,
    color: "bg-green-500/10 text-green-400 border border-green-500/20",
    label: "Accepted",
  },
  rejected: {
    icon: <XCircle className="w-4 h-4" />,
    color: "bg-red-500/10 text-red-400 border border-red-500/20",
    label: "Rejected",
  },
};

const MyApplicationsPage = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await applicationsApi.getMyApplications();
        setApplications(data);
      } catch {
        setErrorMessage("Failed to load your applications.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (isLoading) return <LoadingSpinner message="Loading your applications..." />;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <FileText className="w-7 h-7 text-sky-400" />
        <div>
          <h1 className="text-2xl font-bold text-white">My Applications</h1>
          <p className="text-sm text-slate-400">{applications.length} application{applications.length !== 1 ? "s" : ""} submitted</p>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-3 rounded-lg text-sm mb-6">
          {errorMessage}
        </div>
      )}

      {applications.length === 0 ? (
        <div className="card text-center py-16">
          <FileText className="w-12 h-12 text-slate-700 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-400 mb-2">No Applications Yet</h3>
          <p className="text-slate-500 mb-4">Browse jobs and apply to get started.</p>
          <button onClick={() => navigate("/jobs")} className="btn-primary">
            Browse Jobs
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => {
            const status = statusConfig[application.status];
            return (
              <div key={application.id} className="card hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Job Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3
                        className="text-lg font-semibold text-white truncate cursor-pointer hover:text-sky-400"
                        onClick={() => navigate(`/jobs/${application.jobId}`)}
                      >
                        {application.job.title}
                      </h3>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                        {status.icon}
                        {status.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" />
                        {application.job.company.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Applied {new Date(application.appliedAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* AI Score */}
                  {application.matchScore !== null && (
                    <div className="flex items-center gap-3 bg-white/5 rounded-lg px-4 py-3 sm:min-w-[160px]">
                      <Sparkles className="w-5 h-5 text-accent-500 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wide">AI Score</p>
                        <p className={`text-xl font-bold ${
                          application.matchScore >= 70 ? "text-green-400" :
                          application.matchScore >= 40 ? "text-yellow-400" : "text-red-400"
                        }`}>
                          {application.matchScore}/100
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Reason */}
                {application.matchReason && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-sm text-slate-300">{application.matchReason}</p>
                  </div>
                )}

                {/* CV Info */}
                {application.cvUrl && (() => {
                  const token = localStorage.getItem("atlass_token");
                  const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || '';
                  const cvHref = `${baseUrl}${application.cvUrl}${token ? `?token=${token}` : ''}`;
                  return (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <a
                      href={cvHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 text-sm font-medium"
                    >
                      <FileDown className="w-4 h-4" />
                      View submitted CV
                    </a>
                  </div>
                  );
                })()}

                {/* Reviewer Notes */}
                {application.reviewerNotes && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Recruiter Feedback</p>
                    <p className="text-sm text-slate-300">{application.reviewerNotes}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyApplicationsPage;
