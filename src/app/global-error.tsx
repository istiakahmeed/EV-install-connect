"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-GB">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#FAFDFC] px-4 text-center text-[#051919]">
        <div className="max-w-md rounded-3xl border border-[#D7ECE7] bg-white p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-[#088F8B]">
            EVInstallConnect
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            Temporary service interruption
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4F6A6A]">
            An unexpected error interrupted this page. Please retry or return to
            the homepage.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-full bg-[#051919] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#072E2D] cursor-pointer"
            >
              Reload page
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="rounded-full border border-[#BBDAD3] bg-white px-5 py-2.5 text-xs font-bold text-[#051919]"
            >
              Go to homepage
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
