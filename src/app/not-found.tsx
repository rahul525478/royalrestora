import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-brand-dark flex items-center justify-center px-6">
      <div className="text-center">
        <div className="font-serif text-9xl font-bold text-gradient-aura mb-4">404</div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-md mx-auto">
          The page you are looking for does not exist. Please check the URL or return to the homepage.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-rose text-white shadow-glow hover:scale-105 transition-all"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
