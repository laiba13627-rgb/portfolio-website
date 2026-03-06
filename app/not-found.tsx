import Link from 'next/link';

const allPages = [
  { name: 'Home', path: '/' },
  { name: 'Skills', path: '/skills' },
  { name: 'Education', path: '/education' },
  { name: 'Contact', path: '/contact' },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-900 pt-24 px-6 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-6xl font-bold text-white mb-2 bg-gradient-to-r from-purple-500 to-black bg-clip-text text-transparent">
          Page not found
        </h1>
        <p className="text-gray-400 text-lg mb-8">
          The page you’re looking for doesn’t exist. Here are all the pages on this site:
        </p>
        <nav className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
          {allPages.map((page) => (
            <Link
              key={page.path}
              href={page.path}
              className="px-6 py-3 bg-gradient-to-br from-purple-200/20 to-blue-200/20 border border-purple-300/20 rounded-lg text-white font-medium hover:from-purple-200/30 hover:to-blue-200/30 transition-all"
            >
              {page.name}
            </Link>
          ))}
        </nav>
        <Link
          href="/"
          className="inline-block mt-8 text-purple-400 hover:text-purple-300 font-medium"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
