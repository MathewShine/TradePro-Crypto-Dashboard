export default function PromoBanner() {
  return (
    <div className="relative overflow-hidden p-6 rounded-xl bg-gradient-to-br from-primary to-primary/60 text-background-dark group cursor-pointer">
      <div className="relative z-10">
        <h4 className="font-black text-lg leading-tight mb-1">ZERO FEES</h4>
        <p className="text-sm font-bold opacity-80 mb-4">On all trades today!</p>

        <div className="flex items-center gap-2">
          <div className="bg-background-dark text-white text-[10px] px-2 py-1 rounded font-mono">
            02h
          </div>
          <div className="bg-background-dark text-white text-[10px] px-2 py-1 rounded font-mono">
            45m
          </div>
          <div className="bg-background-dark text-white text-[10px] px-2 py-1 rounded font-mono">
            12s
          </div>
        </div>
      </div>

      <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-7xl opacity-10 group-hover:scale-110 transition-transform">
        celebration
      </span>
    </div>
  );
}
