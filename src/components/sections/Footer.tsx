import { Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-12 lg:px-20 py-12">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="eyebrow mb-2">OOH Control Center</div>
          <p className="text-sm text-muted">
            Propuesta tecnológica · Mendoza · Argentina
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 text-sm">
          <div className="flex items-center gap-2 text-muted">
            <Mail className="w-4 h-4 text-accent" />
            <a
              href="mailto:franquitocarbini10@gmail.com"
              className="hover:text-foreground transition-colors"
            >
              franquitocarbini10@gmail.com
            </a>
          </div>
          <div className="font-mono text-xs text-muted-2">
            Pitch v1.0 · {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </footer>
  );
}
