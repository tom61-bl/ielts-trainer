import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Headphones,
  Highlighter,
  Languages,
  Lock,
  PenLine,
  Sparkles,
  Volume2,
} from "lucide-react";

const boards = [
  {
    num: "01",
    href: "/listening",
    title: "听力",
    en: "Listening",
    body: "底部随行播放器，点题号秒跳对应音频锚点；支持倍速、自动判卷与逐题解析。",
    tags: ["题号跳转", "倍速播控", "答题卡判卷"],
    icon: Headphones,
    tone: "tone-listening",
  },
  {
    num: "02",
    href: "/reading",
    title: "阅读",
    en: "Reading",
    body: "文章与题目左右分栏，支持整篇朗读、四色荧光笔批注，以及登录导入私有 Markdown 卷。",
    tags: ["分栏对照", "四色批注", "Markdown 导入"],
    icon: BookOpen,
    tone: "tone-reading",
  },
  {
    num: "03",
    href: "/writing",
    title: "写作",
    en: "Writing",
    body: "左侧题干图表、右侧无干扰稿纸；内置实时字数统计、倒计时与高分参考范文。",
    tags: ["双栏稿纸", "实时字数", "参考范文"],
    icon: PenLine,
    tone: "tone-writing",
  },
  {
    num: "04",
    href: "/translation",
    title: "翻译",
    en: "Translation",
    body: "按段落展开精准中译，支持整段朗读、划词查音标释义并一键收入个人生词本。",
    tags: ["段落精译", "划词发音", "生词本"],
    icon: Languages,
    tone: "tone-translation",
  },
] as const;

const stats = [
  { value: "4 大模块", label: "听 · 读 · 写 · 译全流程" },
  { value: "3+ 套全真卷", label: "原创模拟 + Markdown 私有卷" },
  { value: "240+ 精编题", label: "逐句中文翻译与答案解析" },
  { value: "100% 本地", label: "零付费墙 · 浏览器隐私存储" },
] as const;

const features = [
  {
    icon: Headphones,
    title: "题号音频锚点",
    desc: "点击听力答题卡任意题号，音频自动定位到对应出题句开头。",
  },
  {
    icon: Volume2,
    title: "划词查词与英式发音",
    desc: "选中任意英文单词弹出音标与中文释义，优先调用英式语音朗读。",
  },
  {
    icon: Highlighter,
    title: "四色批注与整句对照",
    desc: "黄、粉、绿、蓝四色荧光笔持久化留存，支持划句即时看译文。",
  },
  {
    icon: Lock,
    title: "本地优先零追踪",
    desc: "作答记录、草稿、荧光笔迹与私有卷全部留在浏览器本地存储。",
  },
] as const;

export function BoardHome() {
  return (
    <div className="board-home">
      <section className="hero-panel">
        <div className="hero-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          <span>Exam-Layout IELTS Practice Studio · 原创模拟卷 · 全部功能直接开放</span>
        </div>
        <h1 className="hero-title">
          按真题卷面，专注练习
          <span className="hero-title-accent">雅思听说读写</span>
        </h1>
        <p className="hero-lead">
          一套开箱即用的开源雅思训练工作台：听力随行播控与题号锚点、阅读分栏精练与 Markdown 导入、写作双栏稿纸与计时、段落精译与划词生词本。
        </p>
        <div className="hero-actions">
          <Link href="/listening" className="btn btn-primary hero-cta">
            <Headphones size={17} aria-hidden="true" />
            开始听力模考
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/reading" className="btn btn-ghost hero-cta-secondary">
            <BookOpen size={17} aria-hidden="true" />
            进入阅读精练
          </Link>
        </div>
        <dl className="hero-stats" aria-label="核心特性统计">
          {stats.map((item) => (
            <div key={item.value} className="hero-stat">
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="board-section" aria-labelledby="modules-heading">
        <div className="section-head">
          <h2 id="modules-heading">选择训练板块</h2>
          <p>同一套卷面体验，支持浅色、深色与护眼三种主题切换</p>
        </div>
        <div className="board-grid">
          {boards.map((board) => {
            const Icon = board.icon;
            return (
              <Link key={board.href} href={board.href} className={`board-card ${board.tone}`}>
                <div className="board-card-top">
                  <span className="board-card-icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                  <span className="board-card-num">{board.num}</span>
                </div>
                <div className="board-card-head">
                  <strong>{board.title}</strong>
                  <span className="board-card-en">{board.en}</span>
                </div>
                <p className="board-card-body">{board.body}</p>
                <div className="board-card-tags">
                  {board.tags.map((tag) => (
                    <span key={tag} className="board-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="board-card-foot">
                  <span>进入练习</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="toolkit-section" aria-labelledby="toolkit-heading">
        <div className="section-head">
          <h2 id="toolkit-heading">内置精学工具链</h2>
          <p>专为深度精听与精读设计的无干扰辅助能力</p>
        </div>
        <div className="toolkit-grid">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="toolkit-card">
                <span className="toolkit-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
