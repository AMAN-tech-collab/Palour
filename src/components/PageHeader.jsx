export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 bg-[#302522] text-[#F8F3EE] border-b border-[#C5A46D]/25">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-6 lg:px-10">
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#C5A46D] mb-3.5 sm:mb-4">
          {eyebrow}
        </p>
        <h1
          className="font-serif font-medium text-[#F8F3EE] leading-[1.06] sm:leading-[1.03] tracking-tight max-w-3xl mb-4 sm:mb-5"
          style={{
            fontSize: 'clamp(2.1rem, 5.2vw, 4.4rem)',
            textWrap: 'balance',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base lg:text-lg text-[#E8D8C8]/85 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
