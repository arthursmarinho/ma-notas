import PortalFrame from "./PortalFrame";

export default function MediaDetailLoading() {
  return (
    <PortalFrame title="Carregando…">
      <div className="animate-pulse border border-(--ma-line) bg-(--ma-surface) p-4">
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="h-56 w-40 shrink-0 border border-(--ma-line-soft) bg-(--ma-surface-alt) sm:h-64" />
          <div className="flex-1 space-y-3">
            <div className="h-6 w-3/4 max-w-md bg-(--ma-surface-alt)" />
            <div className="h-3 w-1/2 bg-(--ma-surface-alt)" />
            <div className="h-3 w-1/3 bg-(--ma-surface-alt)" />
            <div className="mt-4 space-y-2">
              <div className="h-3 w-full bg-(--ma-surface-alt)" />
              <div className="h-3 w-full bg-(--ma-surface-alt)" />
              <div className="h-3 w-5/6 bg-(--ma-surface-alt)" />
            </div>
          </div>
        </div>
      </div>
    </PortalFrame>
  );
}
