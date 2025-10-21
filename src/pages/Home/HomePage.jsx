import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto">
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4 text-blue-600">Learn anytime, anywhere</h1>
          <p className="text-gray-600 mb-6">
            Live & recorded classes for CBSE and state boards, plus professional courses.
          </p>

          <div className="space-x-3">
            <Link to="/courses" className="px-4 py-2 bg-blue-600 text-white rounded-md">Explore Courses</Link>
            <Link to="/login" className="px-4 py-2 border rounded-md">Login</Link>
          </div>
        </div>

        <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
          <div className="text-gray-400">Hero / Banner image</div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow-sm">Live Courses (CBSE/State)</div>
          <div className="p-4 bg-white rounded shadow-sm">Recorded Courses</div>
          <div className="p-4 bg-white rounded shadow-sm">Tests & Notes</div>
        </div>
      </section>
    </div>
  );
}
