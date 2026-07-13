interface ProofBarItem {
  number: string;
  label: string;
}

interface ProofBarProps {
  items: ProofBarItem[];
}

export default function ProofBar({ items }: ProofBarProps) {
  return (
    <section
      className="flex items-center justify-center flex-wrap gap-0 px-6 md:px-12 py-4"
      style={{
        background: 'var(--plaster-d)',
        borderTop: '1px solid var(--sand)',
        borderBottom: '1px solid var(--sand)',
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-3 px-8 md:px-10 py-3"
          style={{
            borderRight: i < items.length - 1 ? '1px solid var(--sand-d)' : 'none',
          }}
        >
          <span
            className="text-[28px] font-light leading-none"
            style={{ fontFamily: 'var(--font-d)', color: 'var(--terra)' }}
          >
            {item.number}
          </span>
          <span
            className="text-[10px] uppercase tracking-[.1em] leading-tight"
            style={{ fontFamily: 'var(--font-s)', color: 'var(--muted)' }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </section>
  );
}
