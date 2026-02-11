import React from 'react';
import MentorNavbar from '../MentorComponents/MentorNavbar';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <MentorNavbar />

      {/* Hero Section */}
      <div className="relative w-full h-[550px] flex flex-col items-center">
        {/* Background Illustration */}
        <img 
          src="/researchcollab.png" 
          alt="Collaboration Illustration" 
          className="w-full h-full object-cover"
        />
        
        {/* Overlay Dark Title Box */}
        <div className="absolute top-1/3 z-10 bg-black/50 backdrop-blur-sm px-12 py-6 rounded-lg shadow-2xl border border-white/10">
          <h1 className="text-white text-5xl font-bold tracking-tight">ResearchCollab</h1>
        </div>

        {/* Floating White Welcome Card */}
        <div className="absolute -bottom-16 z-20 bg-white shadow-xl rounded-2xl p-10 max-w-3xl text-center mx-4 border border-gray-100">
          <p className="text-gray-700 leading-relaxed text-lg">
            Welcome to <span className="font-bold">ResearchCollab</span>, your platform for meaningful academic collaboration. Here, 
            aspiring researchers and seasoned mentors come together to explore, co-author, and innovate. 
            Whether you're submitting a proposal or reviewing one, <span className="font-bold">ResearchCollab</span> bridges vision with guidance.
          </p>
        </div>
      </div>

      {/* Contact Section - Spacer for the floating card */}
      <div className="mt-32 px-4 pb-12 flex flex-col items-center">
        {/* Blue Gradient Contact Card */}
        <div className="w-full max-w-4xl bg-gradient-to-r from-[#434ebc] via-[#3b82f6] to-[#2563eb] rounded-2xl p-8 text-white text-center shadow-lg transform transition-hover hover:scale-[1.01]">
          <h2 className="text-2xl font-bold mb-6 tracking-wide">Contact Us</h2>
          <div className="space-y-2 text-sm opacity-90">
            <p className="font-medium">Phone: +91 98765 43210</p>
            <p className="font-medium">Email: support@researchcollab.org</p>
            <p className="font-medium">Address: 123 Knowledge Avenue, EduCity, IN</p>
          </div>
        </div>

        {/* Bottom Footer Text */}
        <footer className="mt-12 text-gray-400 italic text-sm">
          Advancing research, one collaboration at a time.
        </footer>
      </div>
    </div>
  );
};

export default HomePage;