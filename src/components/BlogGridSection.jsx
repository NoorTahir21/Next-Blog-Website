"use client";
import { useEffect, useState } from "react";
import ArrowIcon from "./icons/ArrowIcon";

export default function BlogGridSection() {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("https://dummyjson.com/posts");
        if (!res.ok) throw new Error("Failed to fetch blogs");
        const data = await res.json();

        console.log("Grid API Response:", data);

        // DummyJSON returns posts in data.posts array
        if (data.posts && data.posts.length > 0) {
          // Skip the first post (used in hero section) and format the rest
          const formattedPosts = data.posts.slice(1, 7).map((post, index) => ({
            ...post,
            image: `https://picsum.photos/seed/${post.id}/600/400`,
            excerpt:
              post.body.length > 150
                ? post.body.substring(0, 150) + "..."
                : post.body,
            author: `User ${post.userId}`,
            date: new Date(
              Date.now() - index * 24 * 60 * 60 * 1000
            ).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            slug: post.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, ""),
          }));
          setBlogPosts(formattedPosts);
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

  const handleReadMore = (slug) => {
    window.location.href = `/blog/${slug}`;
  };

  if (loading) {
    return (
      <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-12 sm:mb-16 lg:mb-20">
            Our Blog
          </h2>
          <p className="text-center text-gray-600">Loading blogs...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-12 sm:mb-16 lg:mb-20">
            Our Blog
          </h2>
          <p className="text-center text-red-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-12 sm:mb-16 lg:mb-20">
          Our Blog
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Clickable Image */}
              <div
                className="aspect-video bg-gray-200 overflow-hidden cursor-pointer"
                onClick={() => handleReadMore(post.slug)}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src =
                      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225"><rect width="400" height="225" fill="%23f3f4f6"/><text x="200" y="112" text-anchor="middle" fill="%236b7280" font-size="16">Blog Image</text></svg>';
                  }}
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-gray-500 text-sm mb-4">{post.date}</p>
                {/* Clickable Title */}
                <h3
                  className="text-[24px] sm:text-xl lg:text-2xl font-medium text-gray-900 mb-4 leading-[36px] group-hover:text-blue-600 transition-colors cursor-pointer"
                  onClick={() => handleReadMore(post.slug)}
                >
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                {/* Clickable Read More Button */}
                <button
                  onClick={() => handleReadMore(post.slug)}
                  className="inline-flex items-center text-[#282938] hover:text-blue-700 font-medium text-sm sm:text-base transition-colors group"
                >
                  Read More
                  <ArrowIcon className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
