"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { LuCodeXml, LuFolderGit2, LuHouse, LuLayers, LuMail, LuMessageCircle, LuUserRound } from "react-icons/lu";
import { profile } from "@/data/profile";
import { navLinks, ui } from "@/data/ui";
import { T } from "@/lib/i18n";
import { CommandTrigger } from "./command-palette";
import { TerminalTrigger } from "./extras/triggers";
import { LangToggle } from "./ui/lang-toggle";
import { ThemeToggle } from "./ui/theme-toggle";
import { LogoMark } from "./ui/logo-mark";

/** Icon cho thanh menu dưới đáy trên điện thoại */
const tabIcons: Record<string, IconType> = {
  "#home": LuHouse,
  "#about": LuUserRound,
  "#skills": LuCodeXml,
  "#services": LuLayers,
  "#projects": LuFolderGit2,
  "#contact": LuMail,
};

/** Cuộn quá bao nhiêu px thì thanh menu chuyển sang dạng viên thuốc gọn */
const SCROLL_THRESHOLD = 24;

const indicatorSpring = { type: "spring", stiffness: 380, damping: 30 } as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SCROLL_THRESHOLD));

  // Tải lại trang khi đang ở giữa trang thì chưa có sự kiện cuộn nào: tự kiểm tra một lần
  useEffect(() => {
    const id = requestAnimationFrame(() => setScrolled(window.scrollY > SCROLL_THRESHOLD));
    return () => cancelAnimationFrame(id);
  }, []);

  // Đánh dấu mục đang xem trên menu
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/*
        Ở đầu trang: thanh menu rộng, trong suốt như cũ.
        Cuộn xuống: thu lại thành một thanh nổi bo tròn, khoác kiểu thẻ quen thuộc của trang (nền thẻ + viền gradient xanh như các card),
        logo tròn và nút cuối nằm khít hai đầu bo, tên "Duy An" thu vào chỉ còn logo (màn hình có menu chữ).
        Nền thanh nổi là lớp riêng chỉ đổi độ mờ, không dùng backdrop-blur; kích thước đổi bằng CSS transition, không chạy JS mỗi khung hình.
        Header phủ ngang màn hình nhưng không nhận chuột, chỉ thanh menu nhận, để khoảng trống hai bên vẫn bấm xuyên xuống trang.
      */}
      <motion.header
        data-quake
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
      >
        <nav
          aria-label="Main"
          data-compact={scrolled ? "true" : undefined}
          className={`pointer-events-auto relative isolate mx-auto flex items-center justify-between gap-3 border border-transparent transition-[max-width,width,margin,padding,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "mt-2 w-[calc(100%-1rem)] max-w-5xl rounded-[1.75rem] p-1.5 sm:mt-3 sm:w-[calc(100%-2rem)] lg:max-w-[53rem] xl:max-w-[64rem]"
              : "mt-0 w-full max-w-6xl rounded-none px-4 py-4 sm:px-8 sm:py-5"
          }`}
        >
          {/* nền thanh nổi: kiểu "card" của trang, hiện dần khi thu gọn. Bo góc ăn theo thanh (rounded-[inherit]) */}
          <span
            aria-hidden="true"
            className={`card absolute -inset-px -z-10 rounded-[inherit] shadow-[0_18px_44px_-24px_var(--glow-blue)] transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />

          <a href="#home" data-logo className="group flex min-w-0 items-center">
            <LogoMark className="size-10 shadow-[0_8px_24px_-10px_var(--glow-sky)] transition-transform duration-300 group-hover:-rotate-6" />
            {/* Màn hình hẹp (dưới 390px) không đủ chỗ cho cả tên lẫn 4 nút: chỉ giữ logo.
                Thanh thu gọn trên máy tính (có menu chữ): tên thu vào sau logo cho gọn, tiếng Việt dài cũng không bị cắt.
                Dù ẩn bằng mắt, tên vẫn còn cho trình đọc màn hình. */}
            <span
              className={`ml-2.5 truncate font-heading text-lg font-extrabold tracking-tight transition-[max-width,opacity,margin] duration-500 max-[389px]:sr-only sm:ml-3 ${
                scrolled ? "max-w-32 lg:ml-0 lg:max-w-0 lg:opacity-0" : "max-w-32"
              }`}
            >
              {profile.name}
            </span>
          </a>

          <ul className="hidden shrink-0 items-center gap-0.5 lg:flex xl:gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 block rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors xl:px-3.5 ${
                      isActive ? (scrolled ? "text-chip-fg" : "text-fg") : "text-muted hover:text-fg"
                    }`}
                  >
                    <T v={link.label} />
                  </a>
                  {/* Đầu trang: gạch chân. Dạng gọn: ô tròn mờ ôm cả chữ.
                      Cả hai luôn có mặt và chỉ mờ dần qua lại khi đổi kiểu (lớp bọc ngoài lo độ mờ), vì nếu thay chỗ nhau
                      thì motion sẽ kéo giãn cái mới từ chỗ cũ, nhìn như một vệt xanh đè lên chữ. Khi đổi mục, cả hai cùng trượt. */}
                  {isActive && (
                    <>
                      <span aria-hidden="true" className={`absolute inset-0 transition-opacity duration-300 ${scrolled ? "opacity-0" : ""}`}>
                        <motion.span
                          layoutId="nav-line"
                          className="bg-brand absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full xl:inset-x-3.5"
                          transition={indicatorSpring}
                        />
                      </span>
                      <span aria-hidden="true" className={`absolute inset-0 transition-opacity duration-300 ${scrolled ? "" : "opacity-0"}`}>
                        <motion.span layoutId="nav-chip" className="absolute inset-0 rounded-full bg-chip" transition={indicatorSpring} />
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <CommandTrigger hint={false} />
            <TerminalTrigger />
            <LangToggle />
            <ThemeToggle />
            <a
              href="#contact"
              className="bg-brand-strong shine ml-1 hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-[0_10px_28px_-12px_var(--glow-sky)] transition-transform hover:scale-[1.03] md:inline-flex lg:hidden xl:inline-flex"
            >
              <LuMessageCircle className="size-4" aria-hidden="true" />
              <T v={ui.nav.cta} />
            </a>
          </div>
        </nav>
      </motion.header>

      {/* Thanh menu dưới đáy màn hình trên điện thoại và máy tính bảng */}
      <motion.nav
        aria-label="Mobile"
        data-quake
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 bottom-0 z-50 px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] sm:px-3 lg:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-6 rounded-2xl border border-border bg-[var(--nav)] p-1 shadow-[0_-10px_40px_-20px_var(--glow-blue)] backdrop-blur-xl">
          {navLinks.map((link) => {
            const Icon = tabIcons[link.href];
            const isActive = active === link.href;
            return (
              <li key={link.href} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-xl bg-chip"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex flex-col items-center gap-1 rounded-xl px-0.5 py-2 text-[10px] leading-none font-semibold max-[359px]:text-[9px] transition-colors ${
                    isActive ? "text-brand-blue" : "text-muted active:text-fg"
                  }`}
                >
                  <motion.span animate={{ y: isActive ? -1 : 0, scale: isActive ? 1.12 : 1 }}>
                    <Icon className="size-5" aria-hidden="true" />
                  </motion.span>
                  <span className="w-full truncate text-center tracking-tight">
                    <T v={link.short ?? link.label} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </>
  );
}
