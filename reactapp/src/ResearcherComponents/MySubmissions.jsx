import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';
import config from '../constants/config.json';

// UI Components
import Table from '../UIComponents/TableComponents/Table';
import TableRow from '../UIComponents/TableComponents/TableRow';
import TableCell from '../UIComponents/TableComponents/TableCell';
import InputField from '../UIComponents/FormComponents/InputField';
import Button from '../UIComponents/Button';
import ConfirmModal from '../UIComponents/Modals/ConfirmModal';
import PdfModal from '../UIComponents/Modals/PdfModal';
import ProfileModal from '../UIComponents/Modals/ProfileModal';
import ViewCommentsModal from '../UIComponents/Modals/ViewCommentsModal';
import SubmissionDetailsModal from '../UIComponents/Modals/SubmissionDetailsModal'; // New Import
import { useNavigate } from 'react-router-dom';
import TableSkeleton from '../UIComponents/Skeleton/TableSkeleton';

const MySubmissions = () => {
    const { callApi } = useApi();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    // Data States
    const [submissions, setSubmissions] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    // Pagination States
    const [currentPage, setCurrentPage] = useState(config.PAGINATION.DEFAULT_PAGE);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    // Modal States
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    
    const [selectedSubmission, setSelectedSubmission] = useState(null); // State for Title Click
    const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);

    const [pdfUrl, setPdfUrl] = useState(null);
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    const [pdfLoading, setPdfLoading] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // Comment Modal States
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [viewingComments, setViewingComments] = useState([]);

    // 1. Debounce Logic for Search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
            setCurrentPage(1);
        }, config.DEBOUNCING.TIMER);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    // 2. Fetch Logic
    const fetchMySubmissions = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams({
                page: currentPage,
                pageSize: config.PAGINATION.DEFAULT_PAGE_SIZE
            });

            if (debouncedSearch.trim() !== "") {
                params.append('search', debouncedSearch);
            }

            const response = await callApi(`/proposalSubmission/getByUser?${params.toString()}`, 'GET');

            setSubmissions(response.submissions);
            setTotalPages(response.totalPages);
            setTotalRecords(response.total);
            setLoading(false);
        } catch (err) {
            setLoading(false);
            toast.error("Failed to load submissions");
        }
    };

    useEffect(() => {
        fetchMySubmissions();
    }, [currentPage, debouncedSearch]);

    // Actions
    const handleOpenSubmissionDetails = (item) => {
        setSelectedSubmission(item);
        setIsSubmissionModalOpen(true);
    };

    const handleViewProfile = async (profileId) => {
        try {
            const data = await callApi(`/researchAreaProfile/getById/${profileId}`, 'GET');
            setSelectedProfile(data);
            setIsProfileModalOpen(true);
        } catch (err) {
            toast.error("Could not fetch profile details");
        }
    };

    const handleViewProposal = async (url) => {
        setIsPdfModalOpen(true);
        setPdfLoading(true);
        setPdfUrl(url);
        setPdfLoading(false);
    };

    const handleDelete = async () => {
        try {
            await callApi(`/proposalSubmission/delete/${deleteId}`, 'DELETE');
            toast.success("Submission deleted");
            setIsDeleteModalOpen(false);
            fetchMySubmissions();
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    const handleOpenComments = (comments) => {
        setViewingComments(comments || []);
        setIsViewModalOpen(true);
    };

    const statusColors = {
        1: 'text-gray-600',
        2: 'text-blue-600',
        3: 'text-green-600',
        4: 'text-red-600',
        5: 'text-orange-500' 
    };
    const statusLabels = {
        1: 'Submitted',
        2: 'Reviewed',
        3: 'Accepted',
        4: 'Rejected',
        5: 'Need Changes'
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-10">
                <h2 className="text-[#005596] text-3xl font-bold text-center mb-10">My Research Submissions</h2>

                <div className="mb-8 w-full max-w-xs">
                    <InputField
                        placeholder="Search by title..."
                        registration={{
                            value: searchTerm,
                            onChange: (e) => setSearchTerm(e.target.value)
                        }}
                    />
                </div>

                <Table headers={['SNo', 'Title', 'Submission Date', 'Status', 'Action']}>
                    {loading ? (
                        <TableSkeleton rows={config.PAGINATION.DEFAULT_PAGE_SIZE} columns={5} />
                    ) : submissions.length > 0 ? (
                        submissions.map((item, index) => (
                            <TableRow key={item._id}>
                                <TableCell>
                                    {(currentPage - 1) * config.PAGINATION.DEFAULT_PAGE_SIZE + (index + 1)}
                                </TableCell>
                                
                                {/* Clickable Title to show details */}
                                <TableCell>
                                    <button
                                        onClick={() => handleOpenSubmissionDetails(item)}
                                        className="text-[#005596] font-semibold hover:underline text-left transition-colors"
                                    >
                                        {item.researchProfile?.title || 'N/A'}
                                    </button>
                                </TableCell>

                                <TableCell>{new Date(item.submissionDate).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <span className={`font-bold ${statusColors[item.status]}`}>
                                            {statusLabels[item.status]}
                                        </span>
                                        {(item.status === 4 || item.status === 5) && (
                                            <button
                                                onClick={() => handleOpenComments(item.comments)}
                                                className="text-gray-400 hover:text-blue-600 transition"
                                                title="View Admin Comments"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                                </svg>
                                            </button>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2">
                                        <button onClick={() => handleViewProfile(item.researchProfileId)} className="bg-[#005596] text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-[#00447a]">View Profile</button>
                                        <button onClick={() => handleViewProposal(item.proposalFile)} className="bg-[#005596] text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-[#00447a]">View Proposal</button>

                                        {(item.status === 1 || item.status === 5) && (
                                            <button
                                                onClick={() => navigate(`/submit-proposal/${item._id}`)}
                                                className="bg-orange-500 text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-orange-600 transition"
                                            >
                                                Update
                                            </button>
                                        )}

                                        <button
                                            onClick={() => { setDeleteId(item._id); setIsDeleteModalOpen(true); }}
                                            disabled={item.status !== 1}
                                            className={`${item.status === 1 ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-300 cursor-not-allowed'} text-white px-3 py-1.5 rounded text-[11px] font-semibold transition`}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan="5" className="text-center py-10 text-gray-400">
                                No submissions found.
                            </TableCell>
                        </TableRow>
                    )}
                </Table>

                {/* Pagination Controls */}
                <div className="mt-8 flex justify-center items-center gap-4">
                    <Button
                        className="!w-20 !py-1 !bg-[#005596]"
                        disabled={currentPage === 1 || loading}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                        Prev
                    </Button>
                    <span className="text-sm font-medium text-gray-600">
                        Page {currentPage} of {totalPages || 1}
                    </span>
                    <Button
                        className="!w-20 !py-1 !bg-[#005596]"
                        disabled={currentPage === totalPages || totalPages === 0 || loading}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                        Next
                    </Button>
                </div>
            </div>

            {/* Modals */}
            <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} profile={selectedProfile} />
            
            {/* Modal for proposal text details */}
            <SubmissionDetailsModal 
                isOpen={isSubmissionModalOpen} 
                onClose={() => setIsSubmissionModalOpen(false)} 
                submission={selectedSubmission} 
            />

            <PdfModal isOpen={isPdfModalOpen} onClose={() => { setIsPdfModalOpen(false); if (pdfUrl) URL.revokeObjectURL(pdfUrl); setPdfUrl(null); }} pdfUrl={pdfUrl} loading={pdfLoading} title="Research Proposal" />
            <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} loading={loading} title="Delete Submission" message="Are you sure you want to delete this submission?" />

            <ViewCommentsModal
                isOpen={isViewModalOpen}
                onClose={() => setIsViewModalOpen(false)}
                comments={viewingComments}
            />
        </div>
    );
};

export default MySubmissions;