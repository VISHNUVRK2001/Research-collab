import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';

// UI Components
import Textarea from '../UIComponents/FormComponents/Textarea';
import Button from '../UIComponents/Button';
import messages from '../constants/proposalFormMessages.json';
import Loader from '../UIComponents/Loader';

const SubmitProposal = () => {
  const { id } = useParams(); // This is the researchProfileId
  const navigate = useNavigate();
  const { callApi, loading } = useApi();

  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [submissionId, setSubmissionId] = useState(null);
  const [fetchingData, setFetchingData] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // 1. Check if submission already exists for this Research Profile
  useEffect(() => {
    const checkExistingSubmission = async () => {
      try {
        setFetchingData(true);
        // Endpoint to get submission by researchProfileId for the logged-in user
        const response = await callApi(`/proposalSubmission/getById/${id}`, 'GET');

        if (response) {
          setIsUpdateMode(true);
          setSubmissionId(response._id);
          console.log('form reset');
          // Populate form with existing data
          reset({
            priorExperience: response.priorExperience,
            proposalSummary: response.proposalSummary,
            contributionPlan: response.contributionPlan,
            expectedTimeline: response.expectedTimeline,
          });
        }
      } catch (err) {
        // If 404, we stay in "Add" mode. Otherwise, show error.
        if (err.status !== 404) {
          console.error("Error fetching submission:", err);
        }
        setIsUpdateMode(false);
      } finally {
        setFetchingData(false);
      }
    };

    checkExistingSubmission();
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append('priorExperience', data.priorExperience);
      formData.append('proposalSummary', data.proposalSummary);
      formData.append('contributionPlan', data.contributionPlan);
      formData.append('expectedTimeline', data.expectedTimeline);

      // File is optional during update unless the user wants to replace it
      if (data.proposalFile && data.proposalFile[0]) {
        formData.append('proposalFile', data.proposalFile[0]);
      }

      if (isUpdateMode) {
        // Update Existing
        for (const [key, data] of formData.entries()) {
          console.log(key, data);
        }
        await callApi(`/proposalSubmission/update/${submissionId}`, 'PUT', formData);
        toast.success("Proposal updated successfully");
      } else {
        // Add New
        formData.append('researchProfileId', id);
        await callApi('/proposalSubmission/add', 'POST', formData);
        toast.success(messages.api.submitSuccess);
      }

      navigate('/my-proposals');
    } catch (err) {
      toast.error(err.message || messages.api.genericError);
    }
  };

  const allowedFileType = (value) => {
    if (!value || value.length === 0) return true;
    const file = value[0];
    const allowedExtensions = ['pdf', 'doc', 'docx'];
    const fileExtension = file.name.split('.').pop().toLowerCase();
    return allowedExtensions.includes(fileExtension) || "Only PDF and Word documents are allowed";
  };

  if (fetchingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
         <Loader message="Fetching proposal details..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center items-start">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">

        <div className="flex justify-between items-center px-10 py-6">
          <h2 className="text-[#005596] text-2xl font-bold">
            {isUpdateMode ? "Update Research Proposal" : messages.labels.submitHeader}
          </h2>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="bg-[#c4c4c4] hover:bg-gray-400 text-gray-700 px-5 py-1.5 rounded-md text-sm font-semibold transition shadow-sm"
          >
            {messages.labels.backBtn}
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-10 pb-10">
          <Textarea
            label="Prior Research Experience"
            registration={register('priorExperience', { required: messages.validation.priorExperience })}
            error={errors.priorExperience}
          />

          <Textarea
            label="Proposal Summary"
            registration={register('proposalSummary', { required: messages.validation.proposalSummary })}
            error={errors.proposalSummary}
          />

          <Textarea
            label="Contribution Plan"
            registration={register('contributionPlan', { required: messages.validation.contributionPlan })}
            error={errors.contributionPlan}
          />

          <Textarea
            label="Expected Timeline"
            registration={register('expectedTimeline', { required: messages.validation.expectedTimeline })}
            error={errors.expectedTimeline}
          />

          <div className="mb-8 text-left">
            <label className="block text-gray-700 text-[15px] font-semibold mb-1">
              Proposal File (PDF/Word): {!isUpdateMode && <span className="text-red-500">*</span>}
            </label>
            <input
              type="file"
              accept=".pdf, .doc, .docx"
              {...register('proposalFile', {
                required: isUpdateMode ? false : messages.validation.proposalFile,
                validate: { fileType: allowedFileType }
              })}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border file:border-gray-300 file:text-xs file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 cursor-pointer"
            />
            {isUpdateMode && <p className="text-gray-400 text-[11px] mt-1 italic font-medium">Leave empty to keep the current file.</p>}
            {errors.proposalFile && (
              <p className="text-red-500 text-[12px] mt-1 font-medium">
                {errors.proposalFile.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className={`w-full !py-3 ${isUpdateMode ? 'bg-orange-500 hover:bg-orange-600' : 'bg-[#005596] hover:bg-[#00447a]'} text-white font-bold rounded-md transition shadow-md`}
          >
            {loading ? messages.labels.processing : (isUpdateMode ? "Update Proposal" : messages.labels.submitBtn)}
          </Button>

        </form>
      </div>
    </div>
  );
};

export default SubmitProposal;