export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-black dark:to-zinc-900">
      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        {/* Header Section */}
        <header className="mb-16">
          <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
            Caleb Sedgwick
          </h1>
          <p className="mt-4 text-xl text-zinc-600 dark:text-zinc-400">
            Welcome to my personal website
          </p>
        </header>

        {/* About Section */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            About
          </h2>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This is my personal website. I'm currently building it out with more content.
            Check back soon for updates!
          </p>
        </section>

        {/* Contact Section */}
        <section className="mb-16">
          <h2 className="mb-4 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Get in Touch
          </h2>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Feel free to reach out if you'd like to connect.
          </p>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            © {new Date().getFullYear()} Caleb Sedgwick. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
