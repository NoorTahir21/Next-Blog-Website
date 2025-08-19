import React from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BlogSingle({ blog }) {
  if (!blog) {
    return <div className="text-center py-10">Blog not found</div>;
  }

  return (
    <div className="bg-white text-black">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Blog Title */}
        <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>

        {/* Author & Date */}
        <p className="text-gray-500 mb-6">
          {blog.author} • Posted on {blog.date}
        </p>

        {/* Featured Image */}
        <div className="mb-8">
          <Image
            src={blog.image || "/assets/images/default-blog.png"}
            alt={blog.title}
            width={1200}
            height={600}
            className="rounded-lg"
          />
        </div>

        {/* Blog Content */}
        <section className="prose lg:prose-lg max-w-none">
          <div className="text-gray-700 leading-relaxed text-lg">
            {blog.content}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export async function getServerSideProps({ params }) {
  try {
    // Fetch all posts from DummyJSON
    const res = await fetch("https://dummyjson.com/posts");
    if (!res.ok) throw new Error("Failed to fetch posts");

    const data = await res.json();

    if (!data.posts || data.posts.length === 0) {
      return { props: { blog: null } };
    }

    // Find the post that matches the slug
    const matchingPost = data.posts.find((post) => {
      const postSlug = post.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return postSlug === params.slug;
    });

    if (!matchingPost) {
      return { props: { blog: null } };
    }

    // Format the blog data to match the component expectations
    const blog = {
      ...matchingPost,
      image: `https://picsum.photos/seed/${matchingPost.id}/1200/600`,
      content: matchingPost.body,
      author: `User ${matchingPost.userId}`,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      slug: matchingPost.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
    };

    return { props: { blog } };
  } catch (error) {
    console.error("Error fetching blog:", error);
    return { props: { blog: null } };
  }
}
