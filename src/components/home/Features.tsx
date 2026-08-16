// src/components/home/Features.tsx

export default function Features() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto bg-[#FCFCFD]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative group">
          <div className="absolute inset-0 bg-[#FBB03B]/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative bg-white border border-zinc-100 p-12 rounded-[40px] h-full overflow-hidden shadow-sm">
            <h3 className="font-header text-4xl font-bold mb-4">
              Intelligent AI
            </h3>
            <p className="text-zinc-500 text-lg max-w-md">
              We build systems that don't just process data—they understand it.
            </p>
            <div className="mt-12 h-64 bg-gradient-to-br from-zinc-50 to-zinc-100 rounded-2xl border border-dashed border-zinc-200" />
          </div>
        </div>

        <div className="bg-zinc-900 text-white p-12 rounded-[40px] flex flex-col justify-between">
          <h3 className="font-header text-3xl font-bold">
            Global Infrastructure
          </h3>
          <p className="text-zinc-400">
            Scalable cloud solutions that never sleep.
          </p>
        </div>
      </div>
    </section>
  );
}
