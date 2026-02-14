import React from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useApi from '../hooks/useApi';

// UI Components
import Textarea from '../UIComponents/FormComponents/Textarea';
import Button from '../UIComponents/Button';

import messages from '../constants/proposalFormMessages.json';
console.log(messages);


const SubmitProposal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { callApi, loading } = useApi();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // 1. Create FormData instance
      const formData = new FormData();

      // 2. Append text fields
      formData.append('priorExperience', data.priorExperience);
      formData.append('proposalSummary', data.proposalSummary);
      formData.append('contributionPlan', data.contributionPlan);
      formData.append('expectedTimeline', data.expectedTimeline);
      formData.append('researchProfileId', id);

      // 3. Append the File object (data.proposalFile is a FileList)
      if (data.proposalFile && data.proposalFile[0]) {
        formData.append('proposalFile', data.proposalFile[0]);
      }

      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }
      // 4. Send to API
      // Ensure your useApi/axios call handles 'multipart/form-data'
      await callApi('/proposalSubmission/add', 'POST', formData);

      toast.success(messages.api.submitSuccess);
      reset()
      // navigate('/view-research-profiles');
    } catch (err) {
      toast.error(err.message || messages.api.genericError);
    }
  };

  const allowedFileType = (value) => {
    if (!value || value.length === 0) return true; // Let 'required' handle empty state

    const file = value[0];
    const allowedExtensions = ['pdf', 'doc', 'docx'];
    const fileExtension = file.name.split('.').pop().toLowerCase();

    if (!allowedExtensions.includes(fileExtension)) {
      return "Only PDF and Word documents (.doc, .docx) are allowed";
    }
    return true;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center items-start">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">

        {/* Header Section using JSON labels */}
        <div className="flex justify-between items-center px-10 py-6">
          <h2 className="text-[#005596] text-2xl font-bold">
            {messages.labels.submitHeader}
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
              Proposal File (PDF/Word): <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              // 1. Browser hint to filter files in the selection dialog
              accept=".pdf, .doc, .docx, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              {...register('proposalFile', {
                required: messages.validation.proposalFile,
                validate: {
                  fileType: allowedFileType
                }
              })}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border file:border-gray-300 file:text-xs file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 cursor-pointer"
            />
            {errors.proposalFile && (
              <p className="text-red-500 text-[12px] mt-1 font-medium">
                {errors.proposalFile.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full !py-3 bg-[#005596] hover:bg-[#00447a] text-white font-bold rounded-md transition shadow-md"
          >
            {loading ? messages.labels.processing : messages.labels.submitBtn}
          </Button>

        </form>
      </div>
    </div>
  );
};

export default SubmitProposal;