'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4">
          Welcome to iPhone World 📱
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Your trusted Apple destination — latest iPhones, best prices, and expert service.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          At iPhone World, we specialize in providing the newest iPhone models along with high-quality accessories and repair services. Whether you're upgrading your device or buying your first iPhone, we make your experience smooth, fast, and reliable.
        </p>
      </section>

      {/* Featured iPhones */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-blue-600 mb-8">
          Featured iPhones
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">iPhone 15 Pro Max</h3>
            <p className="text-gray-700 text-sm">
              Titanium build, A17 Pro chip, and 5x Telephoto camera for ultimate performance.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">iPhone 14</h3>
            <p className="text-gray-700 text-sm">
              Super Retina display, powerful A15 chip, and improved battery life.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">iPhone SE (3rd Gen)</h3>
            <p className="text-gray-700 text-sm">
              Compact size with powerful performance, Touch ID, and A15 chip.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">
          About iPhone World
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Founded in 2018, iPhone World has become one of the most trusted iPhone shops in the region. We are committed to offering only original Apple products with competitive pricing and expert customer support. Whether you're shopping online or visiting our store, our goal is to make technology simple and accessible.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
