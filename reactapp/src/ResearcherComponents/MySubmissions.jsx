import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';
import config from '../constants/config.json';

// UI Components
import Table from '../UIComponents/Table';
import TableRow from '../UIComponents/TableRow';
import TableCell from '../UIComponents/TableCell';
import InputField from '../UIComponents/InputField';
import Button from '../UIComponents/Button';
import ConfirmModal from '../UIComponents/ConfirmModal';
import PdfModal from '../UIComponents/PdfModal';
import ProfileModal from '../UIComponents/ProfileModal';

const MySubmissions = () => {
    const { callApi, loading } = useApi();
    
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
    const [pdfUrl, setPdfUrl] = useState(null);
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    const [pdfLoading, setPdfLoading] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // 1. Debounce Logic for Search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
            setCurrentPage(1); // Reset to page 1 on new search
        }, config.DEBOUNCING.TIMER);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    // 2. Fetch Logic (Triggers on Page or Search change)
    const fetchMySubmissions = async () => {
        try {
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
        } catch (err) {
            toast.error("Failed to load submissions");
        }
    };

    useEffect(() => {
        fetchMySubmissions();
    }, [currentPage, debouncedSearch]);

    // Actions
    const handleViewProfile = async (profileId) => {
        try {
            const data = await callApi(`/researchAreaProfile/getById/${profileId}`, 'GET');
            setSelectedProfile(data);
            setIsProfileModalOpen(true);
        } catch (err) {
            toast.error("Could not fetch profile details");
        }
    };

    const handleViewProposal = async (submissionId) => {
        setIsPdfModalOpen(true);
        setPdfLoading(true);
        try {
            const blob = await callApi(`/proposalSubmission/view-proposalFile/${submissionId}`, 'GET', null, { responseType: 'blob' });
            const url = URL.createObjectURL(blob);
            setPdfUrl(url);
        } catch (err) {
            toast.error("Error loading PDF");
            setIsPdfModalOpen(false);
        } finally {
            setPdfLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await callApi(`/proposalSubmission/delete/${deleteId}`, 'DELETE');
            toast.success("Submission deleted");
            setIsDeleteModalOpen(false);
            fetchMySubmissions(); // Refresh
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    const statusColors = { 1: 'text-gray-600', 2: 'text-blue-600', 3: 'text-green-600', 4: 'text-red-600' };
    const statusLabels = { 1: 'Submitted', 2: 'Reviewed', 3: 'Accepted', 4: 'Rejected' };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-10">
                <h2 className="text-[#005596] text-3xl font-bold text-center mb-10">My Research Submissions</h2>

                <div className="mb-8 w-full max-w-xs">
                    <InputField 
                        placeholder="Search by title or field..."
                        registration={{
                            value: searchTerm,
                            onChange: (e) => setSearchTerm(e.target.value)
                        }}
                    />
                </div>

                <Table headers={['SNo', 'Title', 'Submission Date', 'Status', 'Action']}>
                    {submissions.length > 0 ? (
                        submissions.map((item, index) => (
                            <TableRow key={item._id}>
                                <TableCell>{(currentPage - 1) * config.PAGINATION.DEFAULT_PAGE_SIZE + (index + 1)}</TableCell>
                                <TableCell className="font-medium text-gray-700">
                                    {item.researchProfile?.title || 'N/A'}
                                </TableCell>
                                <TableCell>{new Date(item.submissionDate).toLocaleDateString()}</TableCell>
                                <TableCell className={`font-bold ${statusColors[item.status]}`}>
                                    {statusLabels[item.status]}
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2">
                                        <button onClick={() => handleViewProfile(item.researchProfileId)} className="bg-[#005596] text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-[#00447a]">View Profile</button>
                                        <button onClick={() => handleViewProposal(item._id)} className="bg-[#005596] text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-[#00447a]">View Proposal</button>
                                        <button onClick={() => { setDeleteId(item._id); setIsDeleteModalOpen(true); }} disabled={item.status !== 1}
                                            className={`${item.status === 1 ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-300 cursor-not-allowed'} text-white px-3 py-1.5 rounded text-[11px] font-semibold transition`}>Delete</button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan="5" className="text-center py-10 text-gray-400">
                                {loading ? "Loading..." : "No submissions found."}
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

            {/* Modals remain the same... */}
            <ProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} profile={selectedProfile} />
            <PdfModal isOpen={isPdfModalOpen} onClose={() => { setIsPdfModalOpen(false); if (pdfUrl) URL.revokeObjectURL(pdfUrl); setPdfUrl(null); }} pdfUrl={pdfUrl} loading={pdfLoading} title="Research Proposal" />
            <ConfirmModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDelete} loading={loading} title="Delete Submission" message="Are you sure you want to delete this submission?" />
        </div>
    );
};

export default MySubmissions;