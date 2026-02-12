import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

// UI Components
import InputField from '../UIComponents/InputField';
import SelectField from '../UIComponents/SelectField';
import Button from '../UIComponents/Button';

// Hook & Messages
import useApi from '../hooks/useApi';
import messages from '../constants/researchAreaProfileFormMessages.json';

const ResearchAreaProfileForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { callApi, loading } = useApi();

  const isEditMode = Boolean(id);

  //  Logic Variables (Calculated outside JSX) ---
  const formHeader = isEditMode ? messages.labels.editHeader : messages.labels.createHeader;
  const submitButtonText = isEditMode ? messages.labels.updateBtn : messages.labels.createBtn;
  const apiEndpoint = isEditMode ? `/researchAreaProfile/update/${id}` : `/researchAreaProfile/add`;
  const apiMethod = isEditMode ? 'PUT' : 'POST';

  // Loading state content
  const buttonContent = loading ? (
    <span className="flex items-center justify-center">
      <svg className="animate-spin h-5 w-5 mr-3 border-t-2 border-white rounded-full" viewBox="0 0 24 24"></svg>
      {messages.labels.processing}
    </span>
  ) : submitButtonText;

  const buttonClass = loading ? "opacity-70 cursor-not-allowed" : "";
  const selectOptions = ['short-term', 'long-term', 'thesis support', 'publication-only'];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      title: '',
      fieldOfStudy: '',
      objective: '',
      collaborationType: '',
      expectedOutcome: ''
    }
  });

  useEffect(() => {
    if (isEditMode) {
      const fetchProfile = async () => {
        try {
          const data = await callApi(`/researchAreaProfile/getById/${id}`, 'GET');
          reset(data);
        } catch (err) {
          toast.error(messages.api.fetchError);
          navigate(-1);
        }
      };
      fetchProfile();
    } else {
      reset({ title: '', fieldOfStudy: '', objective: '', collaborationType: '', expectedOutcome: '' });
    }
  }, [id, isEditMode, reset, navigate]);

  const onSubmit = async (data) => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const payload = isEditMode ? data : { ...data, mentorId: user?._id };

      await callApi(apiEndpoint, apiMethod, payload);

      const successMsg = isEditMode ? messages.api.updateSuccess : messages.api.addSuccess;
      toast.success(successMsg);

      if (isEditMode) {
        navigate('/view-topics');
      } else {
        reset();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || messages.api.genericError;
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 w-full max-w-2xl relative">
        <p>Logout</p>
        <p>Title is required</p>
        <p>Field of study is required</p>
        <p>Objective is required</p>
        <p>Collaboration type is required</p>
        <p>Outcome is required</p>
        <Button
          onClick={() => navigate(-1)}
          className="absolute top-8 left-8 !w-auto !bg-gray-200 !text-gray-700 hover:!bg-gray-300 px-4 py-1.5 text-sm"
        >
          Back
        </Button>

        <h2 className="text-[#005596] text-2xl font-semibold text-center mb-8 mt-4">
          {formHeader}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <InputField
            label="Research Title"
            placeholder="Enter title"
            required
            registration={register("title", { required: messages.validation.titleRequired })}
            error={errors.title}
          />

          <InputField
            label="Field of Study"
            placeholder="e.g., Computer Science, Biology"
            required
            registration={register("fieldOfStudy", { required: messages.validation.fieldRequired })}
            error={errors.fieldOfStudy}
          />

          <InputField
            label="Objective"
            placeholder="e.g., Develop a novel algorithm for..."
            required
            registration={register("objective", { required: messages.validation.objectiveRequired })}
            error={errors.objective}
          />

          <SelectField
            label="Collaboration Type"
            required
            options={selectOptions}
            registration={register("collaborationType", { required: messages.validation.collaborationRequired })}
            error={errors.collaborationType}
          />

          <InputField
            label="Expected Outcome"
            placeholder="e.g., Research paper, prototype"
            required
            registration={register("expectedOutcome", { required: messages.validation.outcomeRequired })}
            error={errors.expectedOutcome}
          />

          <div className="mt-8">
            <Button type="submit" className={buttonClass}>
              {buttonContent}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResearchAreaProfileForm;