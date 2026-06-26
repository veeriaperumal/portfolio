interface SnippetBoxProps {
  label: string;
  text: string;
}

export function SnippetBox({ label, text }: SnippetBoxProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 border-l-4 border-l-blue-600 rounded-r-xl p-5">
      <p className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-2.5">
        {label}
      </p>
      <p className="text-sm text-zinc-700 italic leading-relaxed m-0">
        &ldquo;{text}&rdquo;
      </p>
    </div>
  );
}
