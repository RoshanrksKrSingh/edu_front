import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Online Coaching Comming Soon</h1>
      <p className="text-gray-600 mb-4">Overview of active courses and quick actions.</p>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded border">
          <h3 className="font-semibold">Live Courses</h3>
          <p className="text-sm text-gray-500">Join live sessions</p>
          <Link to="/app/live-courses" className="text-blue-600 text-sm mt-2 inline-block">Go</Link>
        </div>

        <div className="p-4 rounded border">
          <h3 className="font-semibold">Recorded</h3>
          <p className="text-sm text-gray-500">Watch recorded lessons</p>
          <Link to="/app/recorded-courses" className="text-blue-600 text-sm mt-2 inline-block">Go</Link>
        </div>

        <div className="p-4 rounded border">
          <h3 className="font-semibold">Tests</h3>
          <p className="text-sm text-gray-500">Practice & mock tests</p>
          <Link to="/app/test" className="text-blue-600 text-sm mt-2 inline-block">Go</Link>
        </div>
      </div>
    </div>
  );
}
