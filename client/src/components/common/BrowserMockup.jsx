import ImageSlot from './ImageSlot';

const BrowserMockup = ({ src, alt, url, label, className = '' }) => (
  <figure className={`overflow-hidden rounded-xl border border-ink/15 bg-white shadow-[0_1px_0_rgba(15,23,42,0.04),0_24px_48px_-24px_rgba(15,23,42,0.25)] ${className}`}>
    <div className="flex items-center gap-3 border-b border-ink/10 bg-ink/[0.03] px-4 py-3">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
      </div>
      <div className="mx-auto w-full max-w-xs truncate rounded-md bg-white px-3 py-1 text-center text-xs text-ink/50">
        {url}
      </div>
      <span className="w-10" aria-hidden="true" />
    </div>
    <ImageSlot src={src} alt={alt} label={label} ratio="aspect-[16/10]" imgClassName="object-contain" />
  </figure>
);

export default BrowserMockup;
