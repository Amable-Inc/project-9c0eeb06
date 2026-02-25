export default function Home() {
  const products = [
    {
      id: 1,
      name: "Alphonso Mango",
      price: "$12.99",
      description: "The king of mangoes with rich, creamy texture",
      image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=800&q=80"
    },
    {
      id: 2,
      name: "Kent Mango",
      price: "$9.99",
      description: "Sweet and juicy with minimal fiber",
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=800&q=80"
    },
    {
      id: 3,
      name: "Ataulfo Mango",
      price: "$10.99",
      description: "Golden yellow, smooth and sweet",
      image: "https://images.unsplash.com/photo-1605041411669-d91f1b9b1d81?w=800&q=80"
    },
    {
      id: 4,
      name: "Tommy Atkins",
      price: "$8.99",
      description: "Classic variety with vibrant color",
      image: "https://images.unsplash.com/photo-1591073113177-e2a3a8cfe5ab?w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-zinc-200">
        <nav className="mx-auto max-w-7xl px-6 py-6 flex items-center justify-between">
          <h1 className="text-2xl font-light tracking-tight text-zinc-900">MANGO</h1>
          <div className="flex gap-8 text-sm">
            <a href="#products" className="text-zinc-600 hover:text-zinc-900 transition-colors">Products</a>
            <a href="#about" className="text-zinc-600 hover:text-zinc-900 transition-colors">About</a>
            <a href="#contact" className="text-zinc-600 hover:text-zinc-900 transition-colors">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-light tracking-tight text-zinc-900">
              Pure tropical sweetness
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed">
              Experience the finest selection of hand-picked mangoes, 
              delivered fresh from our orchards to your doorstep.
            </p>
            <button className="mt-8 px-8 py-3 bg-zinc-900 text-white text-sm tracking-wide hover:bg-zinc-800 transition-colors">
              SHOP NOW
            </button>
          </div>
          <div className="relative h-[500px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1589961002706-41c3b4c25c7f?w=1200&q=80"
              alt="Fresh mangoes"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="bg-zinc-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light tracking-tight text-zinc-900 mb-4">Our Selection</h2>
            <p className="text-zinc-600">Premium mangoes for every taste</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white group cursor-pointer">
                <div className="relative h-80 overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-light text-zinc-900">{product.name}</h3>
                  <p className="text-sm text-zinc-500">{product.description}</p>
                  <p className="text-xl font-light text-zinc-900 pt-2">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center space-y-6">
          <h2 className="text-3xl font-light tracking-tight text-zinc-900">About Our Mangoes</h2>
          <p className="text-lg text-zinc-600 leading-relaxed">
            We source only the finest mangoes from sustainable orchards around the world. 
            Each fruit is carefully selected at peak ripeness to ensure maximum flavor and quality.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-zinc-500">
          <p>© 2024 MANGO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
