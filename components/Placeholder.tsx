// Remplace une image. Pour mettre une vraie image : déposez-la dans /public/images
// puis utilisez <Image src="/images/mon-image.jpg" ... /> de next/image à la place.
export default function Placeholder({ label, ratio = "4 / 3" }: { label: string; ratio?: string }) {
  return (
    <div className="ph" style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}
