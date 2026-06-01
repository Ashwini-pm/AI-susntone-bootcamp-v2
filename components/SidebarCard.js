// Reusable sidebar glass panel. Used for TOC, Today's Focus, LIP Challenge, Refer & Earn, etc.
export default function SidebarCard({ title, children, className = "" }) {
  return (
    <div className={`glass-card rounded-xl p-6 shadow-sm ${className}`}>
      {title && (
        <h3 className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-4">{title}</h3>
      )}
      {children}
    </div>
  );
}
