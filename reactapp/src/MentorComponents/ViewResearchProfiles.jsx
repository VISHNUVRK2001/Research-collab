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
import TableSkeleton from '../UIComponents/Skeleton/TableSkeleton';

const ViewResearchProfiles = () => {
  const { callApi, loading } = useApi();
  const { getUserRole } = useAuth();
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // New States for Filter and Sort
  const [sortBy, setSortBy] = useState('newest');
  const [filterType, setFilterType] = useState('');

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
      // Updated URL with sort and filter params
      const url = `/researchAreaProfile/getAll?page=${pagination.currentPage}&limit=5&search=${debouncedSearch}&sortBy=${sortBy}&collaborationType=${filterType}`;
      const data = await callApi(url, 'GET');
      setProfiles(data.profiles);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages
      });

      if (role === 'researcher') {
        const submissions = await callApi(`/proposalSubmission/profileIds/getByUser`, 'GET');
        const submissionIds = submissions.map(data => data.researchProfileId);
        setSubmittedProfileIds(submissionIds);
      }
    } catch (err) {
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData();
  }, [pagination.currentPage, debouncedSearch, sortBy, filterType]);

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

  // Helper for Dropdown Styles (matching your UI)
  const selectClass = "block w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#005596] focus:border-transparent transition duration-200";

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

        <h2 className="text-[#005596] text-3xl font-bold text-center mb-8">Research Topics</h2>

        {/* Search and Filters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="w-full">
            <InputField
              placeholder="Search by any field..."
              value={searchTerm}
              registration={{
                onChange: (e) => setSearchTerm(e.target.value),
                value: searchTerm
              }}
            />
          </div>

          <div className="w-full">
            <select
              className={selectClass}
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setPagination(p => ({ ...p, currentPage: 1 }));
              }}
            >
              <option value="">All Collaborations</option>
              <option value="short-term">Short-term</option>
              <option value="long-term">Long-term</option>
              <option value="thesis support">Thesis Support</option>
              <option value="publication-only">Publication Only</option>
            </select>
          </div>

          <div className="w-full">
            <select
              className={selectClass}
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPagination(p => ({ ...p, currentPage: 1 })); }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title-asc">Title (A-Z)</option>
              <option value="title-desc">Title (Z-A)</option>
            </select>
          </div>
        </div>

        <Table headers={['Title', 'Field of Study', 'Collaboration', 'Outcome', 'Objective', 'Action']}>
          {/* Table logic remains exactly same as your code */}
          {loading ? (
            <TableSkeleton rows={5} columns={6} />
          ) : profiles.length > 0 ? (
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
                      {role === 'mentor' && (
                        <>
                          <Button className="!py-1 !text-xs" onClick={() => navigate(`/add-topic/${item._id}`)}>Edit</Button>
                          <Button onClick={() => { setSelectedId(item._id); setIsDeleteModalOpen(true); }} className="!py-1 w-full bg-red-500 hover:bg-red-600 text-white font-semibold rounded-md text-xs transition">Delete</Button>
                        </>
                      )}
                      {role === 'researcher' && (
                        isAlreadySubmitted ? (
                          <Button className="!py-1 !text-xs bg-gray-400 cursor-not-allowed" disabled>Submitted</Button>
                        ) : (
                          <Button className="!py-1 !text-xs bg-green-600 hover:bg-green-700" onClick={() => navigate(`/submit-proposal/${item._id}`)}>Submit Proposal</Button>
                        )
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan="6" className="text-center py-10 text-gray-400 font-medium">
                No profiles found.
              </TableCell>
            </TableRow>
          )}
        </Table>

        {/* Pagination logic remains same as your code */}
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