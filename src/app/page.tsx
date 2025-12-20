import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="relative mx-auto mb-8 w-70 h-40 sm:w-150 sm:h-75">
          <Image
            src="/Logo.png"
            alt="Jupiterax Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-[#71cae5] animate-gradient">
            Under Development
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-light">
            Something amazing is coming soon
          </p>
        </div>

        <p className="text-lg text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          We&apos;re working hard to bring you an incredible experience. Stay
          tuned for updates!
        </p>

        <div className="pt-8 space-y-4">
          <div className="w-full max-w-md mx-auto bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-progress"></div>
          </div>
          <p className="text-sm text-[#71cae5]">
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
