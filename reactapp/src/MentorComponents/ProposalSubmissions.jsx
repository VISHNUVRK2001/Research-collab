import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';

// UI Components
import Table from '../UIComponents/TableComponents/Table';
import TableRow from '../UIComponents/TableComponents/TableRow';
import TableCell from '../UIComponents/TableComponents/TableCell';
import InputField from '../UIComponents/FormComponents/InputField';
import Button from '../UIComponents/Button';
import PdfModal from '../UIComponents/Modals/PdfModal';
import config from '../constants/config.json';
import CommentActionModal from '../UIComponents/Modals/CommentActionModal';
import ViewCommentsModal from '../UIComponents/Modals/ViewCommentsModal';
import TableSkeleton from '../UIComponents/Skeleton/TableSkeleton';
import ProfileModal from '../UIComponents/Modals/ProfileModal'; // Your existing modal
import SubmissionDetailsModal from '../UIComponents/Modals/SubmissionDetailsModal'; // New modal

const ProposalSubmissions = () => {
    const { callApi, loading } = useApi();
    const [submissions, setSubmissions] = useState([]);
    const [total, setTotal] = useState(0);

    // Modal States
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    const [pdfUrl, setPdfUrl] = useState(null);
    const [pdfLoading, setPdfLoading] = useState(false);
    const [viewingResearcher, setViewingResearcher] = useState('');

    // Detail Modal States
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    // Comment Modal States
    const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [activeProposal, setActiveProposal] = useState(null);
    const [modalActionStatus, setModalActionStatus] = useState(null);
    const [tempComments, setTempComments] = useState([""]);
    const [viewingComments, setViewingComments] = useState([]);

    const [params, setParams] = useState({
        page: config.PAGINATION.DEFAULT_PAGE,
        pageSize: config.PAGINATION.DEFAULT_PAGE_SIZE,
        searchValue: '',
        statusFilter: -1,
        sortBy: 'submissionDate',
        sortValue: -1
    });

    const [searchTerm, setSearchTerm] = useState('');
    const totalPages = Math.ceil(total / params.pageSize) || 1;

    const statusMap = {
        1: { label: 'Submitted', color: 'text-gray-600' },
        2: { label: 'Reviewed', color: 'text-blue-600' },
        3: { label: 'Accepted', color: 'text-green-600' },
        4: { label: 'Rejected', color: 'text-red-600' },
        5: { label: 'Need Changes', color: 'text-orange-500' }
    };

    const fetchSubmissions = async () => {
        try {
            const response = await callApi('/proposalSubmission/getAll', 'POST', params);
            setSubmissions(response.data);
            setTotal(response.total);
        } catch (err) {
            toast.error("Failed to fetch submissions");
        }
    };

    useEffect(() => {
        fetchSubmissions();
    }, [params]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            setParams(prev => ({ ...prev, searchValue: searchTerm, page: 1 }));
        }, config.DEBOUNCING.TIMER);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    // Detail Handlers
    const handleOpenResearcherDetails = (item) => {
        setSelectedSubmission(item);
        setIsSubmissionModalOpen(true);
    };

    const handleOpenTopicDetails = (profile) => {
        setSelectedProfile(profile);
        setIsProfileModalOpen(true);
    };

    const handleViewPdf = (item) => {
        setViewingResearcher(item.userName);
        setIsPdfModalOpen(true);
        setPdfUrl(item.proposalFile);
    };

    const closePdfModal = () => {
        setIsPdfModalOpen(false);
        setPdfUrl(null);
    };

    const handleUpdateStatus = async (id, newStatus) => {
        if (newStatus === 4 || newStatus === 5) {
            setActiveProposal(id);
            setModalActionStatus(newStatus);
            setTempComments([""]);
            setIsCommentModalOpen(true);
        } else {
            await submitStatusChange(id, newStatus, []);
        }
    };

    const submitStatusChange = async (id, newStatus, commentsArray) => {
        try {
            await callApi(`/proposalSubmission/updateStatus/${id}`, 'PUT', {
                status: newStatus,
                comments: commentsArray
            });
            toast.success(`Proposal updated to ${statusMap[newStatus].label}`);
            setIsCommentModalOpen(false);
            fetchSubmissions();
        } catch (err) {
            toast.error("Update failed");
        }
    };

    const handleCommentSubmit = () => {
        const filteredComments = tempComments.filter(c => c.trim() !== "");
        submitStatusChange(activeProposal, modalActionStatus, filteredComments);
    };

    const openViewComments = (comments) => {
        setViewingComments(comments);
        setIsViewModalOpen(true);
    };

    const handlePrev = () => params.page > 1 && setParams(prev => ({ ...prev, page: prev.page - 1 }));
    const handleNext = () => params.page < totalPages && setParams(prev => ({ ...prev, page: prev.page + 1 }));

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-[#005596] text-3xl font-bold text-center mb-8">Research Proposals Review</h2>

                <div className="flex gap-4 mb-6 items-center">
                    <div className="w-64">
                        <InputField
                            placeholder="Search by Researcher..."
                            registration={{ value: searchTerm, onChange: (e) => setSearchTerm(e.target.value) }}
                        />
                    </div>
                </div>

                <Table headers={['Researcher Name', 'Research Topic', 'Submission Date', 'Status', 'Action']}>
                    {loading ? (
                        <TableSkeleton rows={config.PAGINATION.DEFAULT_PAGE_SIZE} columns={5} />
                    ) : submissions.length > 0 ? (
                        submissions.map((item) => (
                            <TableRow key={item._id}>
                                {/* Clickable Researcher Name */}
                                <TableCell>
                                    <button 
                                        onClick={() => handleOpenResearcherDetails(item)}
                                        className="text-[#005596] font-semibold hover:underline text-left"
                                    >
                                        {item.userName}
                                    </button>
                                </TableCell>
                                
                                {/* Clickable Research Topic */}
                                <TableCell>
                                    <button 
                                        onClick={() => handleOpenTopicDetails(item.researchProfile)}
                                        className="text-gray-700 font-medium hover:text-[#005596] hover:underline text-left"
                                    >
                                        {item.researchProfile?.title || 'N/A'}
                                    </button>
                                </TableCell>

                                <TableCell>{new Date(item.submissionDate).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <span className={`font-semibold ${statusMap[item.status]?.color}`}>
                                            {statusMap[item.status]?.label}
                                        </span>
                                        <button
                                            onClick={() => openViewComments(item.comments)}
                                            className="text-gray-400 hover:text-blue-500"
                                            title="View Comments"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                            </svg>
                                        </button>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2 flex-wrap max-w-[300px]">
                                        <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-200 transition font-semibold" onClick={() => handleViewPdf(item)}>View PDF</button>

                                        {item.status === 1 && <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-blue-500" onClick={() => handleUpdateStatus(item._id, 2)}>Review</Button>}

                                        {(item.status === 1 || item.status === 2 || item.status === 4 || item.status === 5) && (
                                            <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-green-500" onClick={() => handleUpdateStatus(item._id, 3)}>Accept</Button>
                                        )}

                                        <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-orange-500" onClick={() => handleUpdateStatus(item._id, 5)}>Need Changes</Button>

                                        {(item.status === 1 || item.status === 2 || item.status === 3 || item.status === 5) && (
                                            <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-red-500" onClick={() => handleUpdateStatus(item._id, 4)}>Reject</Button>
                                        )}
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

                <div className="mt-10 flex justify-center items-center gap-4">
                    <Button className="!w-24 !py-1.5 !bg-[#005596]" disabled={params.page === 1 || loading} onClick={handlePrev}>Prev</Button>
                    <span className="text-sm font-bold text-gray-600">Page {params.page} of {totalPages}</span>
                    <Button className="!w-24 !py-1.5 !bg-[#005596]" disabled={params.page >= totalPages || loading} onClick={handleNext}>Next</Button>
                </div>
            </div>

            {/* Modals */}
            <PdfModal isOpen={isPdfModalOpen} onClose={closePdfModal} pdfUrl={pdfUrl} loading={pdfLoading} title={`Proposal - ${viewingResearcher}`} />
            
            <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} profile={selectedProfile} />
            
            <SubmissionDetailsModal isOpen={isSubmissionModalOpen} onClose={() => setIsSubmissionModalOpen(false)} submission={selectedSubmission} />

            <CommentActionModal
                isOpen={isCommentModalOpen}
                onClose={() => setIsCommentModalOpen(false)}
                onSubmit={handleCommentSubmit}
                title={modalActionStatus === 5 ? "Request Changes" : "Reject Proposal"}
                comments={tempComments}
                setComments={setTempComments}
            />

            <ViewCommentsModal
                isOpen={isViewModalOpen}
                onClose={() => setIsViewModalOpen(false)}
                comments={viewingComments}
            />
        </div>
    );
};

export default ProposalSubmissions;