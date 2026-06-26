"use client";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="hidden md:inline-flex px-4 py-2 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition-colors font-mono print:hidden"
    >
      Print / Save PDF
    </button>
  );
}
