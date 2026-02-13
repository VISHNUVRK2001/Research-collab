import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';

// UI Components
import Table from '../UIComponents/Table';
import TableRow from '../UIComponents/TableRow';
import TableCell from '../UIComponents/TableCell';
import InputField from '../UIComponents/InputField';
import Button from '../UIComponents/Button';
import PdfModal from '../UIComponents/PdfModal';
import config from '../constants/config.json';

const ProposalSubmissions = () => {
    const { callApi, loading } = useApi();
    const [submissions, setSubmissions] = useState([]);
    const [total, setTotal] = useState(0);

    // Modal States
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    const [pdfUrl, setPdfUrl] = useState(null);
    const [pdfLoading, setPdfLoading] = useState(false);
    const [viewingResearcher, setViewingResearcher] = useState('');

    // State for API Parameters
    const [params, setParams] = useState({
        page: config.PAGINATION.DEFAULT_PAGE,
        pageSize: config.PAGINATION.DEFAULT_PAGE_SIZE,
        searchValue: '',
        statusFilter: -1,
        sortBy: 'submissionDate',
        sortValue: -1
    });

    const [searchTerm, setSearchTerm] = useState('');

    // Derived State: Calculate total pages
    const totalPages = Math.ceil(total / params.pageSize) || 1;

    const statusMap = {
        1: { label: 'Submitted', color: 'text-gray-600' },
        2: { label: 'Reviewed', color: 'text-blue-600' },
        3: { label: 'Accepted', color: 'text-green-600' },
        4: { label: 'Rejected', color: 'text-red-600' }
    };

    // 1. Fetch data whenever params change (page, search, etc.)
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

    // 2. Debounce Search Logic
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            setParams(prev => ({ 
                ...prev, 
                searchValue: searchTerm, 
                page: 1 // Reset to page 1 on new search
            }));
        }, config.DEBOUNCING.TIMER);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    // Actions
    const handleViewPdf = async (item) => {
        setViewingResearcher(item.userName);
        setIsPdfModalOpen(true);
        setPdfLoading(true);
        try {
            const blobData = await callApi(
                `/proposalSubmission/view-proposalFile/${item._id}`,
                'GET',
                null,
                { responseType: 'blob' }
            );
            const url = URL.createObjectURL(blobData);
            setPdfUrl(url);
        } catch (err) {
            toast.error("Error loading PDF file");
            setIsPdfModalOpen(false);
        } finally {
            setPdfLoading(false);
        }
    };

    const closePdfModal = () => {
        setIsPdfModalOpen(false);
        if (pdfUrl) URL.revokeObjectURL(pdfUrl);
        setPdfUrl(null);
    };

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await callApi(`/proposalSubmission/update/${id}`, 'PUT', { status: newStatus });
            toast.success(`Proposal ${statusMap[newStatus].label} successfully`);
            fetchSubmissions(); // Refresh current view
        } catch (err) {
            toast.error("Update failed");
        }
    };

    // Pagination Handlers
    const handlePrev = () => {
        if (params.page > 1) {
            setParams(prev => ({ ...prev, page: prev.page - 1 }));
        }
    };

    const handleNext = () => {
        if (params.page < totalPages) {
            setParams(prev => ({ ...prev, page: prev.page + 1 }));
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-[#005596] text-3xl font-bold text-center mb-8">
                    Research Proposals for Review
                </h2>

                <div className="flex gap-4 mb-6 items-center">
                    <div className="w-64">
                        <InputField
                            placeholder="Search by Researcher..."
                            registration={{
                                value: searchTerm,
                                onChange: (e) => setSearchTerm(e.target.value)
                            }}
                        />
                    </div>
                </div>

                <Table headers={['Researcher Name', 'Field of Study', 'Objective', 'Submission Date', 'Status', 'Action']}>
                    {submissions.length > 0 ? (
                        submissions.map((item) => (
                            <TableRow key={item._id}>
                                <TableCell>{item.userName}</TableCell>
                                <TableCell>{item.researchProfile?.fieldOfStudy || 'N/A'}</TableCell>
                                <TableCell className="max-w-xs truncate">{item.researchProfile?.objective || 'N/A'}</TableCell>
                                <TableCell>{new Date(item.submissionDate).toLocaleDateString()}</TableCell>
                                <TableCell className={`font-semibold ${statusMap[item.status]?.color}`}>
                                    {statusMap[item.status]?.label}
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2 flex-wrap max-w-[250px]">
                                        <button
                                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-200 transition font-semibold"
                                            onClick={() => handleViewPdf(item)}
                                        >
                                            View
                                        </button>
                                        {item.status === 1 && (
                                            <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-blue-500" onClick={() => handleUpdateStatus(item._id, 2)}>Review</Button>
                                        )}
                                        {(item.status === 1 || item.status === 2 || item.status === 4) && (
                                            <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-green-500" onClick={() => handleUpdateStatus(item._id, 3)}>Accept</Button>
                                        )}
                                        {(item.status === 1 || item.status === 2 || item.status === 3) && (
                                            <Button className="!py-1 !px-2 !text-[10px] !w-auto !bg-red-500" onClick={() => handleUpdateStatus(item._id, 4)}>Reject</Button>
                                        )}
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan="6" className="text-center py-10 text-gray-400">
                                {loading ? "Loading submissions..." : "No submissions found."}
                            </TableCell>
                        </TableRow>
                    )}
                </Table>

                {/* Pagination Controls */}
                <div className="mt-10 flex justify-center items-center gap-4">
                    <Button
                        className="!w-24 !py-1.5 !bg-[#005596]"
                        disabled={params.page === 1 || loading}
                        onClick={handlePrev}
                    >
                        Prev
                    </Button>

                    <span className="text-sm font-bold text-gray-600">
                        Page {params.page} of {totalPages}
                    </span>

                    <Button
                        className="!w-24 !py-1.5 !bg-[#005596]"
                        disabled={params.page >= totalPages || loading}
                        onClick={handleNext}
                    >
                        Next
                    </Button>
                </div>
            </div>

            <PdfModal
                isOpen={isPdfModalOpen}
                onClose={closePdfModal}
                pdfUrl={pdfUrl}
                loading={pdfLoading}
                title={`Proposal - ${viewingResearcher}`}
            />
        </div>
    );
};

export default ProposalSubmissions;