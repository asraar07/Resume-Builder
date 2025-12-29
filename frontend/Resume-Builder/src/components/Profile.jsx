import React, { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import axios from "axios";
import ProfileForm from "./ProfileForm";
import ResumeGenerator from "./ResumeGenerator";

export default function Profile({ user, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
const API_BASE = "https://resume-builder-2-h06j.onrender.com";

  useEffect(() => {
    loadProfile();
  }, [user?.uid]);

  const loadProfile = async () => {
    if (!user?.uid) return;
    try {
      const res = await axios.get(`${API_BASE}/api/profile/${user.uid}`);
      if (res.data) {
        setProfile(res.data);
      }
    } catch (err) {
      console.log("No existing profile found");
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  async function doLogout() {
    await signOut(auth);
    onLogout();
  }

  const deleteProfile = async () => {
    if (!profile) return;
    if (!confirm('Delete your saved profile? This cannot be undone.')) return;
    try {
      const targetUid = profile?.uid || user.uid;
      const res = await axios.delete(`/api/profile/${targetUid}`);
      console.log('Delete response', res.data);
      setProfile(null);
      setEditMode(false);
      alert('Profile deleted');
    } catch (err) {
      console.error('Delete failed', err, err.response?.data);
      alert('Failed to delete profile: ' + (err.response?.data?.error || err.message));
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">

      {/* TOP BAR */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-slate-500">Signed in as</span>
            <span className="font-semibold text-slate-800">
              {user.email}
            </span>
          </div>

          <div className="flex gap-3">
            {profile && !editMode && (
              <button
                onClick={() => setEditMode(true)}
                className="px-4 py-2 rounded-lg
                           bg-blue-500 hover:bg-blue-600
                           text-white text-sm font-medium
                           transition-all"
              >
                Edit Profile
              </button>
            )}
            {profile && (
              <button
                onClick={deleteProfile}
                className="px-4 py-2 rounded-lg
                           bg-red-500 hover:bg-red-600
                           text-white text-sm font-medium
                           transition-all"
              >
                Delete Profile
              </button>
            )}
            <button
              onClick={doLogout}
              className="px-4 py-2 rounded-lg
                         bg-gray-200 hover:bg-gray-300
                         text-gray-800 text-sm font-medium
                         transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!profile || editMode ? (
          <ProfileForm
            user={user}
            initialData={editMode ? profile : null}
            onProfileSaved={(savedProfile) => {
              setProfile(savedProfile);
              setEditMode(false);
            }}
          />
        ) : (
          <ResumeGenerator user={user} profile={profile} />
        )}
      </main>
    </div>
  );
}
