"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const BlogSection = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("https://dummyjson.com/posts");
        if (!res.ok) throw new Error("Failed to fetch blogs");
        const data = await res.json();

        console.log("BlogSection API Response:", data);

        // DummyJSON returns posts in data.posts array
        if (data.posts && data.posts.length > 0) {
          // Get 3 posts starting from index 7 (different from other components)
          const formattedPosts = data.posts.slice(7, 10).map((post, index) => ({
            ...post,
            image: `https://picsum.photos/seed/${post.id}/600/400`,
            description:
              post.body.length > 100
                ? post.body.substring(0, 100) + "..."
                : post.body,
            author: `User ${post.userId}`,
            date: new Date(
              Date.now() - (index + 7) * 24 * 60 * 60 * 1000
            ).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }),
            slug: post.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, ""),
          }));
          setPosts(formattedPosts);
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Could not load blogs.");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  const handlePostClick = (slug) => {
    window.location.href = `/blog/${slug}`;
  };

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[48px] font-semibold leading-[64px] text-[#282938] mb-12 text-left">
            Our Blog
          </h2>
          <p className="text-center text-gray-600">Loading blogs...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[48px] font-semibold leading-[64px] text-[#282938] mb-12 text-left">
            Our Blog
          </h2>
          <p className="text-center text-red-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[48px] font-semibold leading-[64px] text-[#282938] mb-12 text-left">
          Our Blog
        </h2>
        <div className="grid gap-10 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-lg overflow-hidden transition hover:shadow-xl group cursor-pointer"
              onClick={() => handlePostClick(post.slug)}
            >
              {/* Clickable Image */}
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src =
                      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="%23f3f4f6"/><text x="300" y="200" text-anchor="middle" fill="%236b7280" font-size="16">Blog Image</text></svg>';
                  }}
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                {/* Clickable Title */}
                <h3
                  className="text-[18px] font-medium text-[#282938] leading-[30px] mb-3 group-hover:text-blue-600 transition-colors cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePostClick(post.slug);
                  }}
                >
                  {post.title}
                </h3>
                <p className="text-base leading-[28px] text-gray-600 mb-4">
                  {post.description}
                </p>
                {/* Clickable Read More */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePostClick(post.slug);
                  }}
                  className="text-[#282938] text-base font-medium hover:underline hover:text-blue-600 transition-colors"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
