export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 px-4">
      <div className="max-w-2xl w-full text-center space-y-8">      
        <div className="relative mx-auto w-32 h-32 mb-8">
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 animate-pulse opacity-20"></div>
          <div className="absolute inset-2 rounded-full bg-linear-to-r from-indigo-500 to-purple-600 animate-spin-slow"></div>
          <div className="absolute inset-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <svg
              className="w-16 h-16 text-indigo-600 dark:text-indigo-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
            Under Development
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-light">
            Something amazing is coming soon
          </p>
        </div>

        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          We&apos;re working hard to bring you an incredible experience. Stay tuned for updates!
        </p>

        <div className="pt-8 space-y-4">
          <div className="w-full max-w-md mx-auto bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-progress"></div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Building in progress...
          </p>
        </div>

        <div className="pt-12 text-sm text-slate-400 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Jupiterax. All rights reserved.</p>
        </div>
      </div>

    </main>
  );
}
