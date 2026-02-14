import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../Components/Login';
import Signup from '../Components/Signup';
import HomePage from '../Components/HomePage';
import Navbar from '../Components/Navbar';

// Mentor Components
import ResearchAreaProfileForm from '../MentorComponents/ResearchAreaProfileForm';
import ViewResearchProfiles from '../MentorComponents/ViewResearchProfiles';
import ProposalSubmissions from '../MentorComponents/ProposalSubmissions';

// Researcher Components
import SubmitProposal from '../ResearcherComponents/SubmitProposal';
import MySubmissions from '../ResearcherComponents/MySubmissions';
import ForgotPassword from '../Components/ForgotPassword';
import PrivateRoute from '../Components/PrivateRoute';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. PUBLIC ROUTES: Everyone can access */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* 2. SHARED PROTECTED ROUTES: Both Mentor and Researcher */}
      <Route element={<PrivateRoute allowedRoles={['mentor', 'researcher']} />}>
        <Route path="/" element={<Navbar />}>
          <Route index element={<Navigate to="/home" />} />
          <Route path="home" element={<HomePage />} />
          <Route path="view-topics" element={<ViewResearchProfiles />} />
          <Route path="submit-proposal/:id" element={<SubmitProposal />} />
          <Route path="my-proposals" element={<MySubmissions />} />

          {/* 3. MENTOR ONLY ROUTES: Only mentors can access */}
          <Route element={<PrivateRoute allowedRoles={['mentor']} />}>
            <Route path="add-topic" element={<ResearchAreaProfileForm />} />
            <Route path="add-topic/:id" element={<ResearchAreaProfileForm />} />
            <Route path="view-proposals" element={<ProposalSubmissions />} />
          </Route>
        </Route>
      </Route>

      {/* Catch-all Redirect */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AppRoutes;