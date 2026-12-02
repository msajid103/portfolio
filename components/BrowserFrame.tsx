import Image from "next/image";
import type { Project } from "@/data/projects";

type Props = {
  project: Pick<Project, "title" | "image" | "mock" | "displayUrl">;
  priority?: boolean;
  sizes?: string;
};

/** Browser-window frame. Shows the real screenshot if set, otherwise a labelled wireframe. */
export default function BrowserFrame({ project, priority, sizes = "(min-width: 1024px) 60vw, 100vw" }: Props) {
  const { image, mock, title, displayUrl } = project;
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-paper shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        {displayUrl && (
          <span className="min-w-0 flex-1 truncate rounded-full border border-white/10 px-3 py-0.5 text-xs text-mute">{displayUrl}</span>
        )}
      </div>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
      ) : (
        <Wireframe kind={mock} label={title} />
      )}
    </div>
  );
}

function Wireframe({ kind, label }: { kind: Props["project"]["mock"]; label: string }) {
  return (
    <div
      role="img"
      aria-label={`Placeholder for a screenshot of ${label}. Real screenshot to be added.`}
      className="relative aspect-[16/10] overflow-hidden bg-paper-2"
    >
      <div aria-hidden="true" className="absolute inset-0 p-4 md:p-6">
        {kind === "dashboard" && (
          <div className="grid h-full grid-cols-[22%_1fr] gap-4">
            <div className="flex flex-col gap-2">
              <div className="bar h-3 w-2/3" />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="bar h-2 w-full opacity-70" />
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="border border-line bg-paper p-3">
                    <div className="bar mb-2 h-2 w-1/2" />
                    <div className="h-5 w-2/3 bg-accent/80" style={{ opacity: 0.5 + i * 0.2 }} />
                  </div>
                ))}
              </div>
              <div className="flex-1 border border-line bg-paper p-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="mb-2.5 flex gap-3">
                    <div className="bar h-2 w-1/4" />
                    <div className="bar h-2 flex-1 opacity-60" />
                    <div className="bar h-2 w-8" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {kind === "chat" && (
          <div className="mx-auto flex h-full max-w-md flex-col justify-end gap-3">
            <div className="bar h-8 w-2/3 self-start" />
            <div className="h-10 w-3/4 self-end bg-accent/80" />
            <div className="border border-line bg-paper p-2 text-[10px] uppercase tracking-widest text-mute">
              tool call: lookup()
            </div>
            <div className="bar h-12 w-4/5 self-start" />
            <div className="mt-1 h-9 rounded border border-white/20 bg-paper" />
          </div>
        )}
        {kind === "api" && (
          <div className="flex h-full flex-col gap-2 border border-line bg-paper p-4 font-mono text-[11px] text-mute md:text-xs">
            <span>POST /api/orders</span>
            <span className="text-accent">200 OK</span>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bar h-2" style={{ width: `${85 - i * 9}%`, marginLeft: i % 2 ? "1.5rem" : 0 }} />
            ))}
          </div>
        )}
      </div>
      <span className="label absolute bottom-3 right-3 bg-paper px-2 py-1">Screenshot placeholder</span>
    </div>
  );
}
