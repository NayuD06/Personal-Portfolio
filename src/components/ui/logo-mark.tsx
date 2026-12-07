// Logo chữ DA kiểu "liền nét": bụng chữ D chạy thẳng vào chân trái chữ A, hai chữ dính chung một nét,
// chữ trắng trên nền tròn gradient xanh.
// Hình vẽ sẵn trong khung 64x64 lấy tâm vòng tròn làm tâm, chỉ là path tô màu, không dùng id hay mask
// nên đặt ở nhiều chỗ trên cùng một trang vẫn hiện đúng. Biểu tượng tab (src/app/icon.svg) và giữa mã QR MoMo
// (public/donate/momo-qr.svg, momo-qr.png) dùng cùng hình này.

export const LOGO_PATH =
  "M31.7 20.42L31.13 19.88L30.51 19.38L29.87 18.92L29.19 18.51L28.49 18.14L27.76 17.82L27.01 17.55L26.24 17.32L25.46 17.14L24.65 17L23.84 16.9L23.01 16.84L22.2 16.82L10.91 16.82L10.91 51.33L26.84 51.33L30.74 41.83L41.95 41.83L46.02 51.33L53.09 51.33L37.55 15.07L34.7 15.07L32.26 21.01L32.25 21ZM36.22 28.47L39.16 35.33L33.41 35.33ZM17.41 44.83L17.41 23.32L22.12 23.32L22.71 23.34L23.22 23.37L23.71 23.43L24.16 23.51L24.58 23.61L24.97 23.73L25.34 23.86L25.68 24.01L26 24.17L26.3 24.36L26.58 24.56L26.85 24.77L27.1 25.01L27.35 25.28L27.59 25.57L27.82 25.89L28.04 26.24L28.25 26.63L28.46 27.05L28.65 27.51L28.83 28L28.99 28.53L29.06 28.8L22.48 44.83Z";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`bg-brand grid shrink-0 place-items-center rounded-full text-white ${className}`}>
      <svg viewBox="0 0 64 64" className="size-full">
        <path fill="currentColor" d={LOGO_PATH} />
      </svg>
    </span>
  );
}
