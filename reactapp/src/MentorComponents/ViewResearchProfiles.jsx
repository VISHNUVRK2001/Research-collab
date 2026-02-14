import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';
import useAuth from '../hooks/useAuth';

import Table from '../UIComponents/TableComponents/Table';
import TableRow from '../UIComponents/TableComponents/TableRow';
import TableCell from '../UIComponents/TableComponents/TableCell';
import ConfirmModal from '../UIComponents/Modals/ConfirmModal';
import InputField from '../UIComponents/FormComponents/InputField';
import Button from '../UIComponents/Button';
import { useNavigate } from 'react-router-dom';
import config from '../constants/config.json'

const ViewResearchProfiles = () => {
  const { callApi, loading } = useApi();
  const { getUserRole } = useAuth(); 
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  const [submittedProfileIds, setSubmittedProfileIds] = useState([]);

  const [selectedId, setSelectedId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const role = getUserRole();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPagination(prev => ({ ...prev, currentPage: 1 }));
    }, config.DEBOUNCING.TIMER);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchData = async () => {
    try {
      // 1. Fetch Research Profiles
      const url = `/researchAreaProfile/getAll?page=${pagination.currentPage}&limit=5&search=${debouncedSearch}`;
      const data = await callApi(url, 'GET');
      setProfiles(data.profiles);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages
      });

      // 2. If Researcher, fetch their specific submissions to toggle "Submitted" button
      if (role === 'researcher') { 
        const submissions = await callApi(`/proposalSubmission/profileIds/getByUser`, 'GET');
        const submissionIds = submissions.map(data => data.researchProfileId)
        
        setSubmittedProfileIds(submissionIds);
      }
    } catch (err) {
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData();
  }, [pagination.currentPage, debouncedSearch]);

  const confirmDelete = async () => {
    try {
      await callApi(`/researchAreaProfile/delete/${selectedId}`, 'DELETE');
      toast.success("Profile deleted");
      setIsDeleteModalOpen(false);
      fetchData(); 
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        
        <h2 className="text-[#005596] text-3xl font-bold text-center mb-8">Research Topics</h2>

        <div className="mb-6 w-full max-w-sm">
          <InputField
            placeholder="Search by any field..."
            value={searchTerm}
            registration={{
              onChange: (e) => setSearchTerm(e.target.value),
              value: searchTerm
            }}
          />
        </div>

        <Table headers={['Title', 'Field of Study', 'Collaboration', 'Outcome', 'Objective', 'Action']}>
          {profiles.length > 0 ? (
            profiles.map((item) => {
              const isAlreadySubmitted = submittedProfileIds.includes(item._id);

              return (
                <TableRow key={item._id}>
                  <TableCell className="font-semibold">{item.title}</TableCell>
                  <TableCell>{item.fieldOfStudy}</TableCell>
                  <TableCell className="capitalize">{item.collaborationType}</TableCell>
                  <TableCell>{item.expectedOutcome}</TableCell>
                  <TableCell className="max-w-xs truncate">{item.objective}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-2">
                      {/* ROLE LOGIC: MENTOR */}
                      {role === 'mentor' && (
                        <>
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
                        </>
                      )}

                      {/* ROLE LOGIC: RESEARCHER */}
                      {role === 'researcher' && (
                        isAlreadySubmitted ? (
                          <Button 
                            className="!py-1 !text-xs bg-gray-400 cursor-not-allowed" 
                            disabled
                          >
                            Submitted
                          </Button>
                        ) : (
                          <Button 
                            className="!py-1 !text-xs bg-green-600 hover:bg-green-700" 
                            onClick={() => navigate(`/submit-proposal/${item._id}`)}
                          >
                            Submit Proposal
                          </Button>
                        )
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan="6" className="text-center py-10">
                {loading ? "Loading..." : "No profiles found."}
              </TableCell>
            </TableRow>
          )}
        </Table>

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