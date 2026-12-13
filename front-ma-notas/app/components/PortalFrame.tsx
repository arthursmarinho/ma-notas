type PortalFrameProps = {
  title?: string;
  children: React.ReactNode;
};

/** Shared 2010s fixed-width page chrome. */
export default function PortalFrame({ title, children }: PortalFrameProps) {
  return (
    <div className="bg-white text-black">
      <div className="mx-auto w-full max-w-[980px] px-2 py-3 sm:px-3 sm:py-4">
        {title ? (
          <div className="mb-3 border border-[#999] bg-white px-4 py-3 shadow-[2px_2px_6px_rgba(0,0,0,0.15)]">
            <p className="font-serif text-xl font-bold tracking-tight text-black sm:text-2xl">
              {title}
            </p>
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}
