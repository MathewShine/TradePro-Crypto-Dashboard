export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "bg-primary hover:bg-primary/90 text-background-dark font-bold text-sm px-6 py-2 rounded-xl transition-all shadow-[0_0_20px_rgba(0,230,168,0.2)] " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
