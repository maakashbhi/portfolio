interface SectionHeaderProps {
  comment: string;
  title: string;
}

export default function SectionHeader({ comment, title }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <p className="mb-2 font-mono text-sm text-slate-500">{comment}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500" />
    </div>
  );
}
