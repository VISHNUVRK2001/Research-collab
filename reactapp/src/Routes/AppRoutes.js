import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../Components/Login';
import Signup from '../Components/Signup';
import HomePage from '../Components/HomePage';
import Navbar from '../Components/Navbar';
import ResearchAreaProfileForm from '../MentorComponents/ResearchAreaProfileForm';
import ViewResearchProfiles from '../MentorComponents/ViewResearchProfiles';
import ProposalSubmissions from '../MentorComponents/ProposalSubmissions';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Layout Routes (Routes with Navbar) */}
      <Route path="/" element={<Navbar />}>
        <Route index element={<Navigate to="/home" />} />
        <Route path="home" element={<HomePage />} />
        <Route path="add-topic" element={<ResearchAreaProfileForm />} />
        <Route path="add-topic/:id" element={<ResearchAreaProfileForm />} />
        <Route path="view-topics" element={<ViewResearchProfiles />} />
        <Route path="view-proposals" element={<ProposalSubmissions />} />
      </Route>

      {/* Catch-all Redirect */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AppRoutes;