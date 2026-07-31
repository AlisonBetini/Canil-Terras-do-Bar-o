import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";

interface Post {
  id: string;
  mediaUrl: string;
  permalink: string;
  caption?: string;
}

export function InstagramFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const response = await fetch(import.meta.env.VITE_BEHOLD_URL);
        const data = await response.json();

        // O Behold entrega os posts dentro de data.posts ou diretamente no data
        const postsList = Array.isArray(data) ? data : data.posts || [];
        console.log(postsList);
        setPosts(postsList);
      } catch (error) {
        console.error("Erro ao carregar o feed do Instagram:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, []);

  if (loading) return <Spinner className="size-4" />;

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-4 mb-15 p-3">
        <h3 className="section-heading-instagram mb-16">Conheça nossos animais</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {posts &&
            Array.isArray(posts) &&
            posts.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="eyebrow">{post.caption}</span>
                <img
                  src={post.mediaUrl}
                  alt={post.caption || "Post Instagram"}
                  className="w-full h-48 object-cover rounded-lg mt-2.5"
                />
              </a>
            ))}
        </div>
        <div>{posts ? "": <Spinner className="size-10" />}</div>
      </div>
    </>
  );
}
