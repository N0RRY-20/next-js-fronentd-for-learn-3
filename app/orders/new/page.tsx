"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Product, OrderItem } from "../../types";
import { fetchProducts, createOrder } from "../../api";

function formatRupiah(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function NewOrderPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [productsLoading, setProductsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setProductsLoading(true);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError("Gagal memuat products. Pastikan backend sudah berjalan.");
      console.error(err);
    } finally {
      setProductsLoading(false);
    }
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      setOrderItems(orderItems.filter((item) => item.productId !== productId));
    } else {
      const existingItem = orderItems.find(
        (item) => item.productId === productId
      );
      if (existingItem) {
        setOrderItems(
          orderItems.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          )
        );
      } else {
        setOrderItems([...orderItems, { productId, quantity }]);
      }
    }
  }

  function getQuantity(productId: number): number {
    const item = orderItems.find((item) => item.productId === productId);
    return item?.quantity || 0;
  }

  function calculateTotal(): number {
    return orderItems.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError("Nama customer wajib diisi!");
      return;
    }

    if (orderItems.length === 0) {
      setError("Pilih minimal satu product!");
      return;
    }

    try {
      setLoading(true);
      await createOrder({
        customerName,
        items: orderItems,
      });
      router.push("/orders");
    } catch (err) {
      setError("Gagal membuat order. Silakan coba lagi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-lg bg-slate-900/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/orders"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <span className="text-xl">←</span>
            Kembali
          </Link>
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            📦 Orders
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Buat Order Baru
            </h1>
            <p className="text-gray-400">
              Pilih products dan masukkan nama customer
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Customer Name */}
            <div>
              <label
                htmlFor="customerName"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Nama Customer <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="customerName"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Masukkan nama customer"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Products Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-4">
                Pilih Products <span className="text-red-400">*</span>
              </label>

              {productsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent"></div>
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Tidak ada product tersedia.{" "}
                  <Link
                    href="/products/new"
                    className="text-indigo-400 hover:underline"
                  >
                    Tambah product
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map((product) => {
                    const qty = getQuantity(product.id);
                    const isSelected = qty > 0;

                    return (
                      <div
                        key={product.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isSelected
                            ? "bg-indigo-500/20 border-indigo-500/50"
                            : "bg-white/5 border-white/10 hover:border-white/20"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-white">
                              {product.name}
                            </h4>
                            <p className="text-sm text-gray-500">
                              {product.description}
                            </p>
                          </div>
                          <span className="text-sm font-medium text-green-400">
                            {formatRupiah(product.price)}
                          </span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, qty - 1)}
                            className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-white font-medium">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, qty + 1)}
                            className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors flex items-center justify-center"
                          >
                            +
                          </button>
                          {isSelected && (
                            <span className="ml-auto text-sm text-indigo-400">
                              = {formatRupiah(product.price * qty)}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Order Summary */}
            {orderItems.length > 0 && (
              <div className="p-4 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border border-indigo-500/30 rounded-xl">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-400">Total Order</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                      {formatRupiah(calculateTotal())}
                    </p>
                  </div>
                  <div className="text-right text-sm text-gray-400">
                    {orderItems.length} product •{" "}
                    {orderItems.reduce((sum, item) => sum + item.quantity, 0)}{" "}
                    item
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading || orderItems.length === 0}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-cyan-600 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    Memproses...
                  </>
                ) : (
                  <>
                    <span className="text-lg">✓</span>
                    Buat Order
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
