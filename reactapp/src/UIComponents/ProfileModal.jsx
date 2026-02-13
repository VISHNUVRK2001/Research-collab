import React from 'react';

const ProfileModal = ({ isOpen, onClose, profile }) => {
  if (!isOpen || !profile) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 animate-in fade-in zoom-in duration-200">
        <h3 className="text-[#005596] text-xl font-bold mb-6 border-b pb-2">Research Profile</h3>
        
        <div className="space-y-4 text-sm text-gray-700">
          <p><span className="font-bold text-gray-900">Title:</span> {profile.title}</p>
          <p><span className="font-bold text-gray-900">Field of Study:</span> {profile.fieldOfStudy}</p>
          <p><span className="font-bold text-gray-900">Objective:</span> {profile.objective}</p>
          <p><span className="font-bold text-gray-900">Collaboration:</span> {profile.collaborationType}</p>
          <p><span className="font-bold text-gray-900">Expected Outcome:</span> {profile.expectedOutcome}</p>
          <p><span className="font-bold text-gray-900">Created At:</span> {new Date(profile.createdAt).toLocaleString()}</p>
        </div>

        <div className="mt-8 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-[#005596] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#00447a] transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;