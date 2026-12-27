"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Modal } from "../ui/Modal";

const links = [
  { href: "/listening", label: "听力" },
  { href: "/reading", label: "阅读" },
  { href: "/writing", label: "写作" },
  { href: "/translation", label: "翻译" },
  { href: "/help", label: "帮助" },
];

function isPractice(path: string) {
  const clean = path.replace(/\/$/, "") || "/";
  return /^\/ielts\/[^/]+$/.test(clean) || ["/listening", "/reading", "/writing", "/translation"].includes(clean);
}

export function Header() {
  const path = usePathname();
  const cleanPath = path.replace(/\/$/, "") || "/";
  const viewer = isPractice(path);
  const { user, setLoginOpen, logout } = useAuth();
  const [menu, setMenu] = useState(false);

  if (viewer) return null;

  return (
    <header className="site-header">
      <div className="site-header-bar">
        <Link href="/" className="site-logo">
          <span className="site-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 4.5h9.5A2.5 2.5 0 0 1 18 7v12.5H8.5A2.5 2.5 0 0 0 6 22V4.5Z" />
              <path d="M6 4.5A2.5 2.5 0 0 1 8.5 2H18" />
            </svg>
          </span>
          <span className="site-logo-text">
            <strong>雅思真题在线</strong>
            <small>IELTS Trainer</small>
          </span>
        </Link>
        <span className="site-badge" title="原创模拟卷，无付费墙，非官方题库">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          原创模拟 · 零付费墙
        </span>
        <div className="site-header-actions">
          <nav className="site-nav" aria-label="主导航">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cleanPath === link.href ? "is-active" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {user ? (
            <button className="btn btn-text hidden sm:inline-flex" onClick={logout}>
              {user.name}
            </button>
          ) : (
            <button className="btn btn-text hidden sm:inline-flex" onClick={() => setLoginOpen(true)}>
              登录
            </button>
          )}
          <ThemeToggle iconOnly />
          <button className="btn btn-ghost px-3 lg:hidden" onClick={() => setMenu(true)} aria-label="打开菜单">
            <Menu size={18} />
          </button>
        </div>
      </div>
      <Modal open={menu} onClose={() => setMenu(false)} title="导航">
        <div className="flex flex-col gap-1">
          <Link href="/" className="btn btn-text justify-start" onClick={() => setMenu(false)}>
            练习主页
          </Link>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="btn btn-text justify-start" onClick={() => setMenu(false)}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <button
              className="btn btn-ghost mt-3"
              onClick={() => {
                logout();
                setMenu(false);
              }}
            >
              退出 {user.name}
            </button>
          ) : (
            <button
              className="btn btn-primary mt-3"
              onClick={() => {
                setMenu(false);
                setLoginOpen(true);
              }}
            >
              本地登录
            </button>
          )}
        </div>
      </Modal>
    </header>
  );
}
