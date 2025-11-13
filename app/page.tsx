export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
      <main className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-4">
            Random Color Generator Widget
          </h1>

        </div>
        
        <div className="w-full border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="/widget"
            className="w-full"
            style={{ height: '80vh', border: 'none' }}
            title="Random Color Generator Widget"
          />
        </div>
        
       
      </main>
    </div>
  );
}
