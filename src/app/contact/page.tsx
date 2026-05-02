export default function Contact() {
  return (
    <div className="max-w-md mx-auto p-10">
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-4">
        Pitch Your Idea
      </h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-2 border rounded"
        />
        <textarea
          placeholder="Describe your startup idea"
          className="p-2 border rounded"
        />

        <button className="bg-indigo-600 text-white p-2 rounded">
          Submit Pitch
        </button>
      </form>
    </div>
  );
}