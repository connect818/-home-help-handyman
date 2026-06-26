import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-navy-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">🔧</span>
            <span className="text-lg font-bold">Home Help Handyman</span>
          </Link>
          <p className="text-white/50 text-sm text-center">
            &copy; {new Date().getFullYear()} Home Help Handyman. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}