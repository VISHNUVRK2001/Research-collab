import React from 'react';

const SubmissionDetailsModal = ({ isOpen, onClose, submission }) => {
  if (!isOpen || !submission) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8 animate-in fade-in zoom-in duration-200">
        <h3 className="text-[#005596] text-xl font-bold mb-6 border-b pb-2">Proposal Details - {submission.userName}</h3>
        
        <div className="space-y-5 text-sm text-gray-700 max-h-[60vh] overflow-y-auto pr-2">
          <div>
            <p className="font-bold text-gray-900 mb-1 underline">Prior Research Experience</p>
            <p className="bg-gray-50 p-3 rounded-lg border italic">{submission.priorExperience}</p>
          </div>
          <div>
            <p className="font-bold text-gray-900 mb-1 underline">Proposal Summary</p>
            <p className="bg-gray-50 p-3 rounded-lg border">{submission.proposalSummary}</p>
          </div>
          <div>
            <p className="font-bold text-gray-900 mb-1 underline">Contribution Plan</p>
            <p className="bg-gray-50 p-3 rounded-lg border">{submission.contributionPlan}</p>
          </div>
          <div>
            <p className="font-bold text-gray-900 mb-1 underline">Expected Timeline</p>
            <p className="bg-gray-50 p-3 rounded-lg border">{submission.expectedTimeline}</p>
          </div>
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

export default SubmissionDetailsModal;