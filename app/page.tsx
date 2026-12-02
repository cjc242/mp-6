export default async function Home({
                                     searchParams,
                                   }: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
      <div className="flex flex-col items-center bg-blue-200 p-4 min-h-screen">
        <h1 className="text-4xl font-semibold p-4">CS391 OAuth</h1>
        {error && (
            <p className="text-red-600 mb-4">Sign in failed. Please try again.</p>
        )}
        <a
            href="/api/auth/login"
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Sign in with GitHub
        </a>
      </div>
  );
}
