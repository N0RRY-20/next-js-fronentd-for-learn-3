import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <main className="text-center max-w-4xl">
        {/* Logo/Icon */}
        <div className="mb-8">
          <span className="text-8xl">🏪</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Store Manager
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
          Kelola produk dan pesanan dengan mudah. Antarmuka modern untuk
          mengelola toko Anda.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/products"
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-1"
          >
            🛍️ Products
          </Link>
          <Link
            href="/orders"
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-full hover:from-indigo-600 hover:to-cyan-600 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1"
          >
            📦 Orders
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-left">
          <Link
            href="/products"
            className="p-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-purple-500/10 hover:border-purple-500/30 transition-all group"
          >
            <div className="text-2xl mb-2">📋</div>
            <h3 className="text-base font-semibold text-white mb-1 group-hover:text-purple-300">
              Daftar Products
            </h3>
            <p className="text-gray-500 text-xs">Lihat semua produk</p>
          </Link>
          <Link
            href="/products/new"
            className="p-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-pink-500/10 hover:border-pink-500/30 transition-all group"
          >
            <div className="text-2xl mb-2">➕</div>
            <h3 className="text-base font-semibold text-white mb-1 group-hover:text-pink-300">
              Tambah Product
            </h3>
            <p className="text-gray-500 text-xs">Buat produk baru</p>
          </Link>
          <Link
            href="/orders"
            className="p-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-indigo-500/10 hover:border-indigo-500/30 transition-all group"
          >
            <div className="text-2xl mb-2">📦</div>
            <h3 className="text-base font-semibold text-white mb-1 group-hover:text-indigo-300">
              Daftar Orders
            </h3>
            <p className="text-gray-500 text-xs">Lihat semua pesanan</p>
          </Link>
          <Link
            href="/orders/new"
            className="p-5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all group"
          >
            <div className="text-2xl mb-2">🛒</div>
            <h3 className="text-base font-semibold text-white mb-1 group-hover:text-cyan-300">
              Buat Order
            </h3>
            <p className="text-gray-500 text-xs">Buat pesanan baru</p>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-6 text-gray-500 text-sm">
        Powered by <span className="text-purple-400 font-medium">Next.js</span>{" "}
        & <span className="text-pink-400 font-medium">NestJS</span>
      </footer>
    </div>
  );
}
