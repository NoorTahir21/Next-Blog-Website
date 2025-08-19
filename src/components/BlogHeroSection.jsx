"use client";
import { useEffect, useState } from "react";

export default function BlogHeroSection() {
  const [heroBlog, setHeroBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHeroBlog() {
      try {
        const res = await fetch("https://dummyjson.com/posts");
        if (!res.ok) throw new Error("Failed to fetch blog data");
        const data = await res.json();

        console.log("Hero API Response:", data);

        // DummyJSON returns posts in data.posts array
        if (data.posts && data.posts.length > 0) {
          const firstPost = data.posts[0];
          // Add random image and format the data
          const heroBlogData = {
            ...firstPost,
            image: `https://picsum.photos/seed/${firstPost.id}/800/450`,
            excerpt: firstPost.body,
            author: `User ${firstPost.userId}`,
            date: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            slug: firstPost.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, ""),
          };
          setHeroBlog(heroBlogData);
        }
      } catch (err) {
        console.error("Error fetching hero blog:", err);
        setError("Could not load featured blog.");
      } finally {
        setLoading(false);
      }
    }

    fetchHeroBlog();
  }, []);

  if (loading) {
    return (
      <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 px-4 sm:px-6 lg:px-8 font-[inherit]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-600">Loading featured blog...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 px-4 sm:px-6 lg:px-8 font-[inherit]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-red-500">{error}</p>
        </div>
      </section>
    );
  }

  if (!heroBlog) return null;

  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 px-4 sm:px-6 lg:px-8 font-[inherit]">
      <div className="max-w-5xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[48px] font-semibold leading-tight text-gray-900 mb-6">
          {heroBlog.title}
        </h1>

        {/* Author and Date */}
        <div className="text-gray-600 text-sm sm:text-base mb-8">
          <span className="font-medium">
            {heroBlog.author || "Unknown Author"}
          </span>
          <span className="mx-1 sm:mx-2">Posted on</span>
          <span>{heroBlog.date || "Unknown Date"}</span>
        </div>

        {/* Featured Image */}
        <div className="w-full aspect-video bg-gray-200 rounded-md overflow-hidden mb-8 mx-auto max-w-4xl">
          <img
            src={heroBlog.image}
            alt={heroBlog.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225"><rect width="400" height="225" fill="%23f3f4f6"/><text x="200" y="112" text-anchor="middle" fill="%236b7280" font-size="16">Blog Image</text></svg>';
            }}
          />
        </div>

        {/* Blog Excerpt */}
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed mb-6">
            {heroBlog.excerpt}
          </p>

          {/* Read More Button */}
          <div className="text-center">
            <a
              href={`/blog/${heroBlog.slug}`}
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors text-sm sm:text-base"
            >
              Read more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
