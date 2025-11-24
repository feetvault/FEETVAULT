export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-black">
          FEET<span className="text-rose-500">VAULT</span>.
          <span className="text-rose-400 text-5xl">com</span>
        </h1>
        <p className="text-4xl mt-8">The Most Exclusive Feet On Earth</p>
        <div className="mt-16">
          <a href="/explore" className="bg-rose-600 hover:bg-rose-500 px-20 py-8 rounded-full text-4xl font-bold mr-8">
            Enter The Vault
          </a>
          <a href="/creator" className="bg-gradient-to-r from-yellow-600 to-rose-600 px-20 py-8 rounded-full text-4xl font-bold text-black">
            Become Queen
          </a>
        </div>
      </div>
    </div>
  );
}