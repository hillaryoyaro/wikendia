type SearchOverlayProps = { open: boolean; onClose: () => void };

// A light veil, never opaque: the page behind stays readable.
export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  if (!open) return null;

  return <div aria-hidden="true" onClick={onClose} className="fixed inset-0 z-40 bg-black/25" />;
}