import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';

// UI Components
import Table from '../UIComponents/Table';
import TableRow from '../UIComponents/TableRow';
import TableCell from '../UIComponents/TableCell';
import ConfirmModal from '../UIComponents/ConfirmModal';
import InputField from '../UIComponents/InputField'; // Your UI Input
import Button from '../UIComponents/Button';      // Your UI Button
import { useNavigate } from 'react-router-dom';

const ViewResearchProfiles = () => {
  const { callApi, loading } = useApi();
  
  // State for Data
  const [profiles, setProfiles] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  
  // State for Search & Debounce
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  const [selectedId, setSelectedId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const navigate = useNavigate()

  // 1. Handle Debouncing logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPagination(prev => ({ ...prev, currentPage: 1 })); // Reset to page 1 on search
    }, 600); // 600ms delay

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 2. Fetch Data from Backend (Server-side Search & Pagination)
  const fetchProfiles = async () => {
    try {
      const url = `/researchAreaProfile/getAll?page=${pagination.currentPage}&limit=5&search=${debouncedSearch}`;
      const data = await callApi(url, 'GET');
      
      setProfiles(data.profiles);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages
      });
    } catch (err) {
      toast.error("Failed to load profiles");
    }
  };

  // Trigger fetch when page or debounced search changes
  useEffect(() => {
    fetchProfiles();
  }, [pagination.currentPage, debouncedSearch]);

  const confirmDelete = async () => {
    try {
      await callApi(`/researchAreaProfile/delete/${selectedId}`, 'DELETE');
      toast.success("Profile deleted");
      setIsDeleteModalOpen(false);
      fetchProfiles(); 
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        
        <h2 className="text-[#005596] text-3xl font-bold text-center mb-8">Research Topics</h2>

        {/* Search Bar using your InputField */}
        <div className="mb-6 w-full max-w-sm">
          <InputField
            placeholder="Search by any field..."
            value={searchTerm}
            // Since your InputField uses 'registration' for react-hook-form, 
            // we pass a custom object to mimic it for a controlled input.
            registration={{
              onChange: (e) => setSearchTerm(e.target.value),
              value: searchTerm
            }}
          />
        </div>

        <Table headers={['Title', 'Field of Study', 'Collaboration', 'Outcome', 'Objective', 'Action']}>
          {profiles.length > 0 ? (
            profiles.map((item) => (
              <TableRow key={item._id}>
                <TableCell className="font-semibold">{item.title}</TableCell>
                <TableCell>{item.fieldOfStudy}</TableCell>
                <TableCell className="capitalize">{item.collaborationType}</TableCell>
                <TableCell>{item.expectedOutcome}</TableCell>
                <TableCell className="max-w-xs truncate">{item.objective}</TableCell>
                <TableCell>
                  <div className="flex flex-col gap-2">
                    <Button 
                       className="!py-1 !text-xs" 
                       onClick={() => navigate(`/add-topic/${item._id}`)} 
                    >
                      Edit
                    </Button>
                    <Button 
                      onClick={() => { setSelectedId(item._id); setIsDeleteModalOpen(true); }}
                      className="!py-1 w-full bg-red-500 hover:bg-red-600 text-white font-semibold rounded-md text-xs transition"
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan="6" className="text-center py-10">
                {loading ? "Loading..." : "No profiles found."}
              </TableCell>
            </TableRow>
          )}
        </Table>

        {/* Pagination using your Button Component */}
        <div className="mt-10 flex justify-center items-center gap-4">
          <Button
            className="!w-24 !py-1.5"
            disabled={pagination.currentPage === 1}
            onClick={() => setPagination(p => ({ ...p, currentPage: p.currentPage - 1 }))}
          >
            Prev
          </Button>
          
          <span className="text-sm font-bold text-gray-600">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>

          <Button
            className="!w-24 !py-1.5"
            disabled={pagination.currentPage >= pagination.totalPages}
            onClick={() => setPagination(p => ({ ...p, currentPage: p.currentPage + 1 }))}
          >
            Next
          </Button>
        </div>
      </div>

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        message="Are you sure you want to delete this research area profile?"
        loading={loading}
      />
    </div>
  );
};

export default ViewResearchProfiles;