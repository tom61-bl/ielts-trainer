import Link from "next/link";
import { compliance, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="site-footer-brand">
            {site.name} <span>· {site.enName}</span>
          </p>
          {compliance.map((line) => (
            <p key={line} className="mt-2">
              {line}
            </p>
          ))}
        </div>
        <div className="site-footer-links">
          <p className="site-footer-heading">项目与资源</p>
          <div className="site-footer-nav">
            <Link href="/help">帮助与合规说明</Link>
            <a href={site.repoUrl} target="_blank" rel="noreferrer">
              GitHub 仓库 (MIT)
            </a>
            <a href={site.vaultUrl} target="_blank" rel="noreferrer">
              IELTS Vault 备考知识库
            </a>
          </div>
          <p className="mt-3 text-xs text-muted">
            Static Next.js export · Local-first study workspace
          </p>
        </div>
      </div>
    </footer>
  );
}
