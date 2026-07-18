function SkillBadge({ children }) {
  return (
    <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-black/80 shadow-sm">
      {children}
    </span>
  );
}

export default SkillBadge;
