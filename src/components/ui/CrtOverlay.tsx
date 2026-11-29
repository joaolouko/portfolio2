/** Camadas fixas de CRT: scanlines + vinheta e barra de varredura lenta. */
export default function CrtOverlay() {
  return (
    <>
      <div className="crt-roll" aria-hidden="true" />
      <div className="crt-overlay" aria-hidden="true" />
    </>
  );
}
