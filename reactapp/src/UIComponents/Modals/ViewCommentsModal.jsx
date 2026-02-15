import React from 'react'
import Button from '../Button';

const ViewCommentsModal = ({ isOpen, onClose, comments }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 text-center">
                <h3 className="text-xl font-bold mb-4 text-[#005596]">History of Comments</h3>
                <div className="text-left space-y-2 mb-6">
                    {comments && comments.length > 0 ? (
                        comments.map((c, i) => <p key={i} className="p-2 bg-gray-50 rounded border text-sm text-gray-700">• {c}</p>)
                    ) : (
                        <p className="text-gray-400 italic">No comments submitted.</p>
                    )}
                </div>
                <Button onClick={onClose} className="!w-full">Close</Button>
            </div>
        </div>
    );
};


export default ViewCommentsModal