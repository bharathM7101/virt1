"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function SeedPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSeed = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/seed", {
        method: "POST",
      });

      const data = await response.json();

      if (data.success) {
        setMessage("✅ " + data.message);
      } else {
        setMessage("❌ Failed to seed data");
      }
    } catch (error) {
      setMessage("❌ Error: " + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Seed Sample Data</h1>
        <p className="text-gray-400 mb-6">
          Click the button below to add sample interview data to your database.
          This will populate the "Take Interviews" section on the home page.
        </p>

        <Button
          onClick={handleSeed}
          disabled={loading}
          className="btn-primary w-full"
        >
          {loading ? "Seeding..." : "Seed Sample Interviews"}
        </Button>

        {message && (
          <div className="mt-4 p-4 rounded-lg bg-gray-800 text-white">
            {message}
          </div>
        )}

        {message.includes("✅") && (
          <div className="mt-4">
            <a href="/" className="text-blue-400 hover:underline">
              Go to Home Page →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
