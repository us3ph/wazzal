import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ message = "Loading..." }: { message?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 flex-1 min-h-[60vh]">
      <Loader2 className="w-10 h-10 text-sky-400 animate-spin" />
      <p className="mt-4 text-slate-400 font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
