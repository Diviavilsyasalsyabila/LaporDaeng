import { PHOTO_CREDITS } from "@/data/mockPhotos";
import { cn } from "@/lib/utils";

interface PhotoCreditLinkProps {
  src: string;
  className?: string;
}

export function PhotoCreditLink({ src, className }: PhotoCreditLinkProps) {
  const credit = PHOTO_CREDITS[src];
  if (!credit) return null;

  return (
    <a
      href={credit.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`${credit.title}: ${credit.author}, ${credit.license} via Wikimedia Commons`}
      className={cn("text-[10px] leading-tight underline-offset-2 hover:underline", className)}
    >
      Foto: {credit.author} / {credit.license}
    </a>
  );
}
