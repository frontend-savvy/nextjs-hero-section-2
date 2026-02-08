import { cn } from "@/lib/utils";

export default function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "border-2 border-white w-fit px-5 py-4 rounded-lg bg-white/35 backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
