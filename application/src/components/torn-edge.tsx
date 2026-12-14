/**
 * Bord déchiré entre deux couleurs (référence : daddyyankee).
 * Se place en haut d'une section, peint de la couleur de cette section,
 * et mord sur la section du dessus.
 */
const PATHS = [
  "M0,40 L0,22 L38,26 L70,14 L104,24 L150,8 L190,20 L236,12 L270,28 L318,10 L360,22 L402,6 L446,24 L490,14 L534,26 L580,9 L622,21 L668,12 L712,27 L760,11 L806,23 L850,7 L896,20 L940,13 L986,26 L1030,10 L1076,22 L1120,15 L1164,27 L1210,8 L1254,21 L1300,14 L1346,25 L1392,9 L1440,19 L1440,40 Z",
  "M0,40 L0,16 L44,24 L82,10 L128,22 L170,6 L214,18 L262,26 L300,12 L344,20 L392,4 L436,22 L478,12 L524,28 L570,14 L612,24 L660,8 L704,20 L750,13 L794,27 L842,9 L884,23 L932,15 L978,25 L1022,6 L1066,20 L1112,12 L1158,24 L1204,16 L1250,28 L1296,11 L1340,22 L1388,13 L1440,24 L1440,40 Z",
];

export function TornEdge({ color, variant = 0, className = "" }: { color: string; variant?: 0 | 1; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 -top-[clamp(18px,2.6vw,38px)] block h-[clamp(20px,2.8vw,40px)] w-full ${className}`}
    >
      <path d={PATHS[variant]} fill={color} />
    </svg>
  );
}
