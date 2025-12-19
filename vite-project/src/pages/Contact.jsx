export default function Contact() {
  return (
    <section className="py-20 max-w-xl">
      <h1 className="text-3xl font-bold mb-6">Hubungi Saya</h1>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Nama"
          className="w-full border p-3 rounded"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded"
        />
        <textarea
          placeholder="Pesan"
          className="w-full border p-3 rounded h-32"
        />
        <button
          type="submit"
          className="bg-sky-700 text-white px-6 py-2 rounded hover:bg-sky-800 transition"
        >
          Kirim
        </button>
      </form>
    </section>
  )
}
