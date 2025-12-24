import React, { useState } from "react";
import AuthForm from "./components/AuthForm";
import Profile from "./components/Profile";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-10">
        AI Resume Tailor
      </h1>

      {/* 🔐 AUTH */}
      {!user ? (
        <div className="max-w-md mx-auto">
          <AuthForm onLogin={setUser} />
        </div>
      ) : (
        <div className="max-w-4xl mx-auto">
          <Profile user={user} onLogout={() => setUser(null)} />
        </div>
      )}
    </div>
  );
}
