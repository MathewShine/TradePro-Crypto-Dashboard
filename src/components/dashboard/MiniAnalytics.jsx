export default function MiniAnalytics() {
  return (
    <div className="bg-white/5 border border-border-dark rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-white text-sm">Total Transactions</h3>
        <span className="text-xs text-primary font-bold">+18.5%</span>
      </div>

      <div className="flex items-end gap-2 h-24 mb-4">
        <div className="flex-1 bg-white/5 hover:bg-primary/40 transition-colors rounded-t h-[40%]" title="Mon"></div>
        <div className="flex-1 bg-white/5 hover:bg-primary/40 transition-colors rounded-t h-[60%]" title="Tue"></div>
        <div className="flex-1 bg-white/5 hover:bg-primary/40 transition-colors rounded-t h-[35%]" title="Wed"></div>
        <div className="flex-1 bg-white/5 hover:bg-primary/40 transition-colors rounded-t h-[90%]" title="Thu"></div>
        <div className="flex-1 bg-primary rounded-t h-[75%]" title="Fri"></div>
        <div className="flex-1 bg-white/5 hover:bg-primary/40 transition-colors rounded-t h-[50%]" title="Sat"></div>
        <div className="flex-1 bg-white/5 hover:bg-primary/40 transition-colors rounded-t h-[45%]" title="Sun"></div>
      </div>

      <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
    </div>
  );
}
