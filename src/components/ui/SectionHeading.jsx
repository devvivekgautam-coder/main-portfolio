export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <div
      className={`gsap-reveal mb-14 ${
        isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      }`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/30 bg-[#FFD700]/10 px-4 py-1.5 font-mono-code text-xs font-medium tracking-widest text-[#FFED9C] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFD700] shadow-[0_0_8px_#FFD700]" />
        {eyebrow}
      </span>
      <h2 className="heading-3d-depth mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        <span className="text-chrome-3d">{title}</span>
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      )}
      <div
        className={`mt-6 h-px w-24 bg-gradient-to-r from-[#FFD700] via-[#FFED9C] to-[#C0C0C0] ${
          isCenter ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
