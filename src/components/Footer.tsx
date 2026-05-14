export default function Footer() {
  return (
    <footer className="border-t py-8 section-padding" style={{ background: "#0a0a0a", borderColor: "rgba(255,255,255,0.07)" }}>
      <div className="max-content flex flex-col sm:flex-row items-center justify-between gap-4 text-sm" style={{ color: "#52525b" }}>
        <p>&copy; {new Date().getFullYear()} Samyak Gade &middot; Hamburg, Germany</p>
        <nav className="flex gap-6">
          {["About", "Projects", "Experience", "Contact"].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`}
              className="hover:text-neutral-300 transition-colors">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
