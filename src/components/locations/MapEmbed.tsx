interface MapEmbedProps {
  latitude?: number | null;
  longitude?: number | null;
  title?: string;
}

export function MapEmbed({ latitude, longitude, title }: MapEmbedProps) {
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    return null;
  }

  const src = `https://www.google.com/maps?q=${latitude},${longitude}&z=14&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
      <iframe
        title={title || "Location map"}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[320px] w-full"
      />
    </div>
  );
}
