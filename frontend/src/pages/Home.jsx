export default function Home() {
  return (
    <div>
      <section className="bg-sky-50 border-b">
        <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 items-center gap-8">
          <div>
            <div className="text-sm uppercase tracking-wider text-sky-700">Quality Education at Low Fees</div>
            <h1 className="text-3xl md:text-5xl font-bold mt-2">Shree Ramraj Memorial Public School</h1>
            <p className="mt-4 text-gray-700">Nurturing young minds with values, discipline, and academic excellence.</p>
          </div>
          <div className="h-48 md:h-64 bg-gray-200 rounded-lg"/>
        </div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
        <div className="h-56 bg-gray-200 rounded-lg"/>
        <div>
          <h2 className="text-2xl font-semibold mb-2">About Us</h2>
          <p className="text-gray-700">We are committed to providing holistic education with a focus on moral values and modern pedagogy. Our experienced faculty ensures that each child receives personalized attention.</p>
        </div>
      </section>
    </div>
  );
}
