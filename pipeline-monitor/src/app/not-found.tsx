import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-6xl font-bold text-slate-700">404</h1>
      <p className="text-lg text-slate-400 mt-4">Page not found</p>
      <Link
        href="/"
        className="mt-6 px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-500/20"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
