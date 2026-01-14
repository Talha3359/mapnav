export default function ProductCard({ title, description, href }) {
  return (
    <a
      href={href}
      className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.08]"
    >
      <div className="text-xl font-semibold tracking-tight">{title}</div>
      <div className="mt-3 text-sm leading-6 text-white/70">{description}</div>
      <div className="mt-6 text-sm font-semibold text-white/90 group-hover:text-white">
        {title} →
      </div>
    </a>
  );
}
