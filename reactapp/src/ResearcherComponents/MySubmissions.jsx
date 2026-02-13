import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';
import useAuth from '../hooks/useAuth';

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
    const { getUserRole } = useAuth();
    
    const [submissions, setSubmissions] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal States
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    
    const [pdfUrl, setPdfUrl] = useState(null);
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    const [pdfLoading, setPdfLoading] = useState(false);

    const [deleteId, setDeleteId] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    

    const fetchMySubmissions = async () => {
        try {
            // Note: Backend expects userId in params based on your snippet
            const data = await callApi(`/proposalSubmission/getByUser`, 'GET');
            setSubmissions(data);
            setFilteredData(data);
        } catch (err) {
            toast.error("Failed to load submissions");
        }
    };

    useEffect(() => {
        fetchMySubmissions();
    }, []);

    // Debounced Search Logic
    useEffect(() => {
        const timer = setTimeout(() => {
            const filtered = submissions.filter(item => 
                item.researchProfileId?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.researchProfileId?.fieldOfStudy?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredData(filtered);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm, submissions]);

    // Action: View Profile (Fetches detail by ID)
    const handleViewProfile = async (profileId) => {
        try {
            const data = await callApi(`/researchAreaProfile/getById/${profileId}`, 'GET');
            setSelectedProfile(data);
            setIsProfileModalOpen(true);
        } catch (err) {
            toast.error("Could not fetch profile details");
        }
    };

    // Action: View Proposal (Fetches PDF Stream)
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
            fetchMySubmissions();
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    const statusColors = {
        1: 'text-gray-600', // Submitted
        2: 'text-blue-600', // Reviewed
        3: 'text-green-600', // Accepted
        4: 'text-red-600'   // Rejected
    };

    const statusLabels = { 1: 'Submitted', 2: 'Reviewed', 3: 'Accepted', 4: 'Rejected' };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-10">
                
                <h2 className="text-[#005596] text-3xl font-bold text-center mb-10">
                    My Research Submissions
                </h2>

                <div className="mb-8 w-full max-w-xs">
                    <InputField 
                        placeholder=""
                        registration={{
                            value: searchTerm,
                            onChange: (e) => setSearchTerm(e.target.value)
                        }}
                    />
                </div>

                <Table headers={['SNo', 'Title', 'Submission Date', 'Status', 'Action']}>
                    {filteredData.length > 0 ? (
                        filteredData.map((item, index) => (
                            <TableRow key={item._id}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell className="font-medium text-gray-700">
                                    {item.researchProfileId?.title || 'N/A'}
                                </TableCell>
                                <TableCell>
                                    {new Date(item.submissionDate).toLocaleDateString()}
                                </TableCell>
                                <TableCell className={`font-bold ${statusColors[item.status]}`}>
                                    {statusLabels[item.status]}
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => handleViewProfile(item.researchProfileId?._id)}
                                            className="bg-[#005596] text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-[#00447a] transition"
                                        >
                                            View Profile
                                        </button>
                                        <button 
                                            onClick={() => handleViewProposal(item._id)}
                                            className="bg-[#005596] text-white px-3 py-1.5 rounded text-[11px] font-semibold hover:bg-[#00447a] transition"
                                        >
                                            View Proposal
                                        </button>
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
                                {loading ? "Loading..." : "No submissions found."}
                            </TableCell>
                        </TableRow>
                    )}
                </Table>

                {/* Pagination Placeholder matching screenshot */}
                <div className="mt-8 flex justify-center items-center gap-4">
                    <Button className="!w-20 !py-1 !bg-[#005596]" disabled>Prev</Button>
                    <span className="text-sm font-medium text-gray-600">Page 1 of 1</span>
                    <Button className="!w-20 !py-1 !bg-[#005596]" disabled>Next</Button>
                </div>
            </div>

            {/* Modals */}
            <ProfileModal 
                isOpen={isProfileModalOpen} 
                onClose={() => setIsProfileModalOpen(false)} 
                profile={selectedProfile} 
            />

            <PdfModal 
                isOpen={isPdfModalOpen}
                onClose={() => {
                    setIsPdfModalOpen(false);
                    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
                    setPdfUrl(null);
                }}
                pdfUrl={pdfUrl}
                loading={pdfLoading}
                title="Research Proposal"
            />

            <ConfirmModal 
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
                loading={loading}
                title="Delete Submission"
                message="Are you sure you want to delete this submission?"
            />
        </div>
    );
};

export default MySubmissions;