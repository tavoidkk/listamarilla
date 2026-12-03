import QRCode from "qrcode";

interface QrCodeProps {
  value: string;
  label: string;
  className?: string;
}

/**
 * QR real, generado en el servidor como SVG (sin imágenes ni JS en cliente).
 */
export async function QrCode({ value, label, className }: QrCodeProps) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#12120f", light: "#ffffff" },
  });

  return (
    <span
      className={className}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
