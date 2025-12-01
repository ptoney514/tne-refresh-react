import { useSession } from './lib/auth-client';

function App() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            TNE Refresh
          </h1>
          <nav>
            {session ? (
              <span className="text-gray-600 dark:text-gray-300">
                Welcome, {session.user.name}
              </span>
            ) : (
              <a
                href="/login"
                className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                Sign In
              </a>
            )}
          </nav>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
              Welcome to TNE Refresh
            </h2>
            <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
              React + Neon + Tailwind + Vercel + BetterAuth + Drizzle
            </p>
            <div className="mt-8">
              <a
                href="#get-started"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
