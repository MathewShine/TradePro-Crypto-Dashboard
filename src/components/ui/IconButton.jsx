export default function IconButton({ icon, dot = false }) {
  return (
    <button className="p-2 text-slate-400 hover:text-white relative">
      <span className="material-symbols-outlined">{icon}</span>
      {dot ? (
        <span className="absolute top-2 right-2 size-2 bg-primary rounded-full border-2 border-surface-dark" />
      ) : null}
    </button>
  );
}
