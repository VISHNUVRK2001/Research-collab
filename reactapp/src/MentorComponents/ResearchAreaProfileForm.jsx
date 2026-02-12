import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

// Custom UI Components
import InputField from '../UIComponents/InputField';
import SelectField from '../UIComponents/SelectField';
import Button from '../UIComponents/Button';

// Custom Hook
import useApi from '../hooks/useApi';

const ResearchAreaProfileForm = () => {
  const { id } = useParams(); // Get ID from URL
  const navigate = useNavigate();
  const { callApi, loading } = useApi();

  const isEditMode = Boolean(id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm({
    defaultValues: {
      title: '',
      fieldOfStudy: '',
      objective: '',
      collaborationType: '',
      expectedOutcome: ''
    }
  });

  // 1. Fetch data if in Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const fetchProfile = async () => {
        try {
          const data = await callApi(`/researchAreaProfile/getById/${id}`, 'GET');
          // Reset form with fetched data
          reset({
            title: data.title,
            fieldOfStudy: data.fieldOfStudy,
            objective: data.objective,
            collaborationType: data.collaborationType,
            expectedOutcome: data.expectedOutcome
          });
        } catch (err) {
          toast.error("Failed to load topic details");
          navigate(-1); // Go back if fetch fails
        }
      };
      fetchProfile();
    } else {
        // If switching from Edit to Add, clear the form
        reset({
            title: '',
            fieldOfStudy: '',
            objective: '',
            collaborationType: '',
            expectedOutcome: ''
          });
    }
  }, [id, isEditMode, reset]);

  // 2. Handle Add or Update
  const onSubmit = async (data) => {
    try {
      const endpoint = isEditMode 
        ? `/researchAreaProfile/update/${id}` 
        : `/researchAreaProfile/add`;
      
      const method = isEditMode ? 'PUT' : 'POST';

      // We include mentorId if adding (usually handled by auth on backend, but added for safety)
      const user = JSON.parse(localStorage.getItem('user'));
      const payload = isEditMode ? data : { ...data, mentorId: user?._id };

      await callApi(endpoint, method, payload);
      
      toast.success(`Research Topic ${isEditMode ? 'updated' : 'added'} successfully!`);
      
      if (isEditMode) {
        navigate('/view-topics'); // Navigate back to list after update
      } else {
        reset(); // Just clear form if adding
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'add'} topic`;
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      {/* Container Card */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 w-full max-w-2xl relative">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute left-8 top-8 bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm transition"
        >
          Back
        </button>

        <h2 className="text-[#005596] text-2xl font-semibold text-center mb-8 mt-4">
          {isEditMode ? 'Edit Research Topic' : 'Create New Research Topic'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <InputField
            label="Research Title"
            placeholder="Enter title"
            required
            registration={register("title", { required: "Title is required" })}
            error={errors.title}
          />

          <InputField
            label="Field of Study"
            placeholder="e.g., Computer Science, Biology"
            required
            registration={register("fieldOfStudy", { required: "Field of study is required" })}
            error={errors.fieldOfStudy}
          />

          <InputField
            label="Objective"
            placeholder="e.g., Develop a novel algorithm for..."
            required
            registration={register("objective", { required: "Objective is required" })}
            error={errors.objective}
          />


          <SelectField
            label="Collaboration Type"
            required
            options={['short-term', 'long-term', 'thesis support', 'publication-only']}
            registration={register("collaborationType", { required: "Collaboration type is required" })}
            error={errors.collaborationType}
          />

          <InputField
            label="Expected Outcome"
            placeholder="e.g., Research paper, prototype"
            required
            registration={register("expectedOutcome", { required: "Outcome is required" })}
            error={errors.expectedOutcome}
          />



          <div className="mt-8">
            <Button 
              type="submit" 
              className={loading ? "opacity-70 cursor-not-allowed" : ""}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3 border-t-2 border-white rounded-full" viewBox="0 0 24 24"></svg>
                  Processing...
                </span>
              ) : (
                isEditMode ? "Update Topic" : "Add Topic"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResearchAreaProfileForm;