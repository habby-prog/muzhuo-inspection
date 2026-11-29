import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-slate-50 min-h-[70vh] flex items-center justify-center px-6 py-24">
      <div className="text-center max-w-xl">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-primary-600 mb-4">404</p>
        <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-slate-600 mb-10">
          这个页面不存在或已移动。查看博客全部文章，或直接预约验货服务。
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/"
            className="rounded-full bg-primary-600 px-8 py-3 font-bold uppercase tracking-widest text-sm text-white hover:bg-primary-700 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="rounded-full border border-slate-300 px-8 py-3 font-bold uppercase tracking-widest text-sm text-slate-700 hover:border-primary-600 hover:text-primary-600 transition-colors"
          >
            Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
