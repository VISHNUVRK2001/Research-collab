import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../Components/Login';
import Signup from '../Components/Signup';
import HomePage from '../Components/HomePage';
import Navbar from '../Components/Navbar';
import PrivateRoute from '../Components/PrivateRoute';

// Mentor & Researcher Components
import ResearchAreaProfileForm from '../MentorComponents/ResearchAreaProfileForm';
import ViewResearchProfiles from '../MentorComponents/ViewResearchProfiles';
import ProposalSubmissions from '../MentorComponents/ProposalSubmissions';
import SubmitProposal from '../ResearcherComponents/SubmitProposal';
import MySubmissions from '../ResearcherComponents/MySubmissions';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* SHARED ROUTES (LEVEL_3: Both Mentor and Researcher) */}
      <Route element={<PrivateRoute requiredLevel="LEVEL_3" />}>
        <Route path="/" element={<Navbar />}>
          <Route index element={<Navigate to="/home" />} />
          <Route path="home" element={<HomePage />} />
          <Route path="view-topics" element={<ViewResearchProfiles />} />
          <Route path="submit-proposal/:id" element={<SubmitProposal />} />
          <Route path="my-proposals" element={<MySubmissions />} />

          {/* MENTOR ONLY (LEVEL_1: Only mentor) */}
          <Route element={<PrivateRoute requiredLevel="LEVEL_1" />}>
            <Route path="add-topic" element={<ResearchAreaProfileForm />} />
            <Route path="add-topic/:id" element={<ResearchAreaProfileForm />} />
            <Route path="view-proposals" element={<ProposalSubmissions />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AppRoutes;