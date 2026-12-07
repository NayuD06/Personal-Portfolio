"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { LuCoffee, LuDownload } from "react-icons/lu";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import { foundSecret } from "@/lib/extras";
import { pick, T } from "@/lib/i18n";
import { useLang } from "@/lib/use-lang";
import { Avatar } from "./avatar";

/**
 * Mã QR MoMo (VietQR) ở mặt sau. Đọc từ ảnh MoMo gốc rồi vẽ lại thành SVG cho sắc nét: cùng nội dung chuyển khoản,
 * mức sửa lỗi M (cao hơn bản gốc) nên đặt logo DA ở giữa vẫn quét được. Ảnh đã có sẵn viền trắng 2 ô để máy quét nhận.
 * Đổi tài khoản thì thay hai file trong public/donate (SVG hiện trên trang, PNG cho khách tải về).
 */
const QR_SRC = "/donate/momo-qr.svg";
/** Bản PNG để khách lưu về máy, rồi mở MoMo / app ngân hàng chọn "quét từ ảnh" */
const QR_PNG = "/donate/momo-qr.png";

/**
 * Ảnh đại diện ở đầu trang. Easter egg: nhấp đúp (chạm hai lần trên điện thoại, hoặc Tab tới rồi nhấn Enter / Space)
 * thì ảnh lật ngược như lá bài, mặt sau là mã QR MoMo "mời mình ly cà phê". Làm lại lần nữa thì lật về.
 * Máy bật "giảm chuyển động" thì đổi mặt ngay, không xoay.
 */
export function AvatarFlip({ sizes }: { sizes: string }) {
  const lang = useLang();
  const [flipped, setFlipped] = useState(false);
  const lastClick = useRef(0);

  const flip = () => {
    const next = !flipped;
    setFlipped(next);
    // id "pixel" giữ nguyên để không mất tiến độ easter egg khách đã lưu trong máy
    if (next) foundSecret("pixel");
  };

  return (
    <>
      <button
        type="button"
        data-flipped={flipped || undefined}
        aria-label={pick(flipped ? ui.hero.qrLabel : ui.hero.photo, lang).replace("{name}", profile.name)}
        onClick={(event) => {
          // nhấn Enter / Space trên bàn phím: lật luôn (event.detail = 0)
          if (event.detail === 0) return flip();
          // chuột / ngón tay: chỉ lật khi bấm hai lần liên tiếp (dưới 0,4 giây)
          if (event.timeStamp - lastClick.current < 400) {
            lastClick.current = 0;
            flip();
          } else {
            lastClick.current = event.timeStamp;
          }
        }}
        // viền focus bo theo khung ảnh (quy tắc :focus-visible chung không đặt bo góc cho nút này)
        style={{ borderRadius: "2.5rem" }}
        className="avatar-flip relative block size-full touch-manipulation select-none"
      >
        <span className="avatar-flip-inner relative block size-full">
          {/* mặt trước: ảnh thật */}
          <span className="avatar-face bg-brand absolute inset-0 rounded-[2.5rem] p-[3px] shadow-[0_0_80px_-10px_var(--glow-blue)]">
            <span className="relative block size-full overflow-hidden rounded-[calc(2.5rem-3px)] bg-bg">
              <Avatar sizes={sizes} priority />
            </span>
          </span>
          {/* mặt sau: thẻ "mời mình ly cà phê" với mã QR MoMo. Chữ trên thẻ vẽ bằng CSS (::before) vì tên nút đã có aria-label */}
          <span className="avatar-face avatar-back bg-brand absolute inset-0 rounded-[2.5rem] p-[3px] shadow-[0_0_80px_-10px_var(--glow-blue)]">
            <span className="qr-face relative flex size-full flex-col items-center justify-center overflow-hidden rounded-[calc(2.5rem-3px)] bg-[#060c1a]">
              <span aria-hidden="true" className="qr-text qr-title inline-flex items-center gap-[0.5em] font-mono font-bold text-[#93c5fd]">
                <LuCoffee className="size-[1.3em] shrink-0" />
                <span className="l-en css-text" data-text={ui.hero.qrTitle.en} />
                <span className="l-vi css-text" data-text={ui.hero.qrTitle.vi} />
              </span>
              <span aria-hidden="true" className="qr-frame relative">
                <Image src={QR_SRC} alt="" width={450} height={450} unoptimized className="qr-img block size-full" />
              </span>
              <span aria-hidden="true" className="qr-text qr-note font-mono text-[#7d8db0]">
                <span className="l-en css-text" data-text={ui.hero.qrNote.en} />
                <span className="l-vi css-text" data-text={ui.hero.qrNote.vi} />
              </span>
            </span>
          </span>
        </span>
      </button>
      {/* nút lưu ảnh QR: nằm ngoài nút lật (không lồng link trong button), chỉ hiện khi đã lật sang mặt QR */}
      {flipped && (
        <a
          href={QR_PNG}
          download="Duy-An-MoMo-QR.png"
          className="qr-save bg-brand-strong absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 translate-y-1/2 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] sm:px-3.5 sm:py-2 sm:text-xs font-semibold whitespace-nowrap text-white shadow-[0_8px_24px_-6px_var(--glow-blue)] transition-[scale] hover:scale-105 active:scale-95"
        >
          <LuDownload className="size-3.5" aria-hidden="true" />
          <T v={ui.hero.qrSave} />
        </a>
      )}
    </>
  );
}
