import posts from "@/data/posts";

export default async function BlogDetail({ params }) {
  const { slug } = await params; // 🔥 INI KUNCINYA

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return <h1>Post tidak ditemukan</h1>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

      {/* AUTHOR & DATE */}
      <p className="text-sm text-gray-500 mb-4">
        Ditulis oleh <strong>{post.author}</strong> • {post.date}
      </p>

      <p>{post.content}</p>
    </div>
  );
}