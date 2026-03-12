import type { JobMatchResponse } from "../types";

interface MatchCardProps {
  match: JobMatchResponse;
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return "text-green-400 bg-green-500/10 border-green-500/20";
  if (score >= 60) return "text-yellow-400 bg-yellow-500/10 border-yellow-500/20";
  if (score >= 40) return "text-orange-400 bg-orange-500/10 border-orange-500/20";
  return "text-red-400 bg-red-500/10 border-red-500/20";
};

const getScoreLabel = (score: number): string => {
  if (score >= 80) return "Excellent Match";
  if (score >= 60) return "Good Match";
  if (score >= 40) return "Fair Match";
  return "Low Match";
};

const MatchCard = ({ match }: MatchCardProps) => {
  const scoreColorClasses = getScoreColor(match.matchScore);

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{match.jobTitle}</h3>
          <p className="text-sm text-slate-400">{match.companyName}</p>
        </div>
        <div
          className={`flex flex-col items-center px-4 py-2 rounded-lg border ${scoreColorClasses}`}
        >
          <span className="text-2xl font-bold">{match.matchScore}</span>
          <span className="text-xs font-medium">{getScoreLabel(match.matchScore)}</span>
        </div>
      </div>

      <div className="bg-white/5 rounded-lg p-4 mt-3">
        <p className="text-sm text-slate-200 font-medium mb-1">AI Analysis</p>
        <p className="text-sm text-slate-300 leading-relaxed">{match.matchReason}</p>
      </div>
    </div>
  );
};

export default MatchCard;
