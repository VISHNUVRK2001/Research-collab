import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';

// UI Components
import Table from '../UIComponents/Table';
import TableRow from '../UIComponents/TableRow';
import TableCell from '../UIComponents/TableCell';
import InputField from '../UIComponents/InputField';
import SelectField from '../UIComponents/SelectField';
import Button from '../UIComponents/Button';

const ProposalSubmissions = () => {
    const { callApi, loading } = useApi();
    const [submissions, setSubmissions] = useState([]);
    const [total, setTotal] = useState(0);
    
    // Query State
    const [params, setParams] = useState({
        page: 1,
        pageSize: 5,
        searchValue: '',
        statusFilter: -1,
        sortBy: 'submissionDate',
        sortValue: -1
    });

    const [searchTerm, setSearchTerm] = useState('');

    // Status Map for labels and colors
    const statusMap = {
        1: { label: 'Submitted', color: 'text-gray-600' },
        2: { label: 'Reviewed', color: 'text-blue-600' },
        3: { label: 'Accepted', color: 'text-green-600' },
        4: { label: 'Rejected', color: 'text-red-600' }
    };

    // 1. Fetch Data: Triggered whenever 'params' changes
    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const response = await callApi('/proposalSubmission/getAll', 'POST', params);
                setSubmissions(response.data);
                setTotal(response.total);
            } catch (err) {
                toast.error("Failed to fetch submissions");
            }
        };

        fetchSubmissions();
    }, [params]); // Dependencies: only params (and callApi if it's stable)

    // 2. Debounced Search Logic: Updates 'params' after user stops typing
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            setParams(prev => ({ ...prev, searchValue: searchTerm, page: 1 }));
        }, 600);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    // 3. Status Update Handler: A standard async function
    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await callApi(`/proposalSubmission/update/${id}`, 'PUT', { status: newStatus });
            toast.success(`Proposal ${statusMap[newStatus].label} successfully`);
            
            // To refresh data, we simply trigger a re-fetch by updating params slightly 
            // or by calling the fetch logic again. To keep it simple without useCallback:
            const response = await callApi('/proposalSubmission/getAll', 'POST', params);
            setSubmissions(response.data);
            setTotal(response.total);
        } catch (err) {
            toast.error("Update failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <p>Logout</p>
            
            <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-[#005596] text-3xl font-bold text-center mb-8">
                    Research Proposals for Review
                </h2>

                {/* Filters Row */}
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
                    <div className="w-48">
                        <SelectField 
                            options={['All', 'Submitted', 'Reviewed', 'Accepted', 'Rejected']}
                            registration={{
                                onChange: (e) => {
                                    const val = e.target.value;
                                    const statusObj = { 'Submitted': 1, 'Reviewed': 2, 'Accepted': 3, 'Rejected': 4 };
                                    setParams(prev => ({ 
                                        ...prev, 
                                        statusFilter: statusObj[val] || -1, 
                                        page: 1 
                                    }));
                                }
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
                                <TableCell>
                                    {new Date(item.submissionDate).toLocaleDateString()}
                                </TableCell>
                                <TableCell className={`font-semibold ${statusMap[item.status]?.color}`}>
                                    {statusMap[item.status]?.label}
                                </TableCell>
                                <TableCell>
                                    <div className="flex gap-2 flex-wrap max-w-[250px]">
                                        <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-200">View</button>
                                        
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

                {/* Pagination */}
                <div className="mt-8 flex justify-center items-center gap-4">
                    <Button 
                        className="!w-20 !py-1 !bg-gray-400" 
                        disabled={params.page === 1}
                        onClick={() => setParams(p => ({ ...p, page: p.page - 1 }))}
                    >Prev</Button>
                    
                    <span className="text-sm font-medium">
                        Page {params.page} of {Math.ceil(total / params.pageSize) || 1}
                    </span>
                    
                    <Button 
                        className="!w-20 !py-1" 
                        disabled={params.page >= Math.ceil(total / params.pageSize)}
                        onClick={() => setParams(p => ({ ...p, page: p.page + 1 }))}
                    >Next</Button>
                </div>
            </div>
        </div>
    );
};

export default ProposalSubmissions;