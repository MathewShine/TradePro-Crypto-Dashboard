import Button from "../ui/Button";

export default function TrendingHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Trending Projects</h1>
        <p className="text-slate-500 text-sm mt-1">
          Based on last 24h trading volume and community activity.
        </p>
      </div>

      <button className="px-4 py-2 text-sm font-semibold text-slate-300 border border-border-dark rounded-xl hover:bg-white/5 transition-colors">
        View All
      </button>
    </div>
  );
}
