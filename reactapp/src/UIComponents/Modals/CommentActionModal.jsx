import React from 'react'
import Button from '../Button';

const CommentActionModal = ({ isOpen, onClose, onSubmit, title, comments, setComments }) => {
    if (!isOpen) return null;

    const addCommentField = () => setComments([...comments, ""]);
    const updateComment = (index, val) => {
        const newComments = [...comments];
        newComments[index] = val;
        setComments(newComments);
    };
    const removeComment = (index) => setComments(comments.filter((_, i) => i !== index));

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                <h3 className="text-xl font-bold mb-4 text-[#005596]">{title}</h3>
                <div className="max-h-60 overflow-y-auto mb-4 space-y-3">
                    {comments.map((comment, index) => (
                        <div key={index} className="flex gap-2 items-start">
                            <div className="flex-1">
                                <label className="text-xs font-semibold text-gray-500">Comment {index + 1}</label>
                                <textarea
                                    className="w-full border rounded-lg p-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                                    value={comment}
                                    onChange={(e) => updateComment(index, e.target.value)}
                                    placeholder="Enter feedback..."
                                />
                            </div>
                            <button onClick={() => removeComment(index)} className="mt-6 text-red-500 hover:text-red-700 text-lg">×</button>
                        </div>
                    ))}
                </div>
                <button
                    onClick={addCommentField}
                    className="text-blue-600 text-sm font-semibold hover:underline mb-4 block"
                >
                    + Add another comment
                </button>
                <div className="flex justify-end gap-2">
                    <button onClick={onClose} className="px-4 py-2 text-gray-600 font-semibold">Cancel</button>
                    <Button className="!w-auto !px-6" onClick={onSubmit}>Submit</Button>
                </div>
            </div>
        </div>
    );
};


export default CommentActionModal