export default function TokenCard({ token }) {
  const {
    iconBg,
    iconText,
    iconName,
    change,
    changeClass,
    name,
    price,
    bars,
    barClass,
  } = token;

  return (
    <div className="bg-surface-dark border border-border-dark p-4 rounded-xl hover:border-primary/30 transition-all cursor-pointer group">
      <div className="flex items-center justify-between mb-4">
        <div className={`size-10 ${iconBg} rounded-full flex items-center justify-center`}>
          <span className={`material-symbols-outlined ${iconText}`}>{iconName}</span>
        </div>
        <div className="text-right">
          <span className={`text-xs font-medium ${changeClass}`}>{change}</span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
          {name}
        </p>
        <h3 className="text-xl font-bold text-white">{price}</h3>
      </div>

      <div className="w-full h-8 flex items-end gap-[2px]">
        {bars.map((h, idx) => (
          <div
            key={idx}
            className={`flex-1 ${barClass} ${h} rounded-t-sm`}
          />
        ))}
      </div>
    </div>
  );
}
