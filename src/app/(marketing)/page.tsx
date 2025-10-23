export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Welcome to GLD Corporate Website</h1>
        
        {/* Placeholder content to allow scrolling */}
        <div className="space-y-8 mb-20">
          <section className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-4">About Us</h2>
            <p className="text-gray-600">
              This is a placeholder section to test the Footer component. 
              Scroll down to see the Footer with GSAP animation.
            </p>
          </section>
          
          <section className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-4">Services</h2>
            <p className="text-gray-600">
              Continue scrolling to trigger the Footer animation.
            </p>
          </section>
          
          <section className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-4">Contact</h2>
            <p className="text-gray-600">
              Footer will appear below this content.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

