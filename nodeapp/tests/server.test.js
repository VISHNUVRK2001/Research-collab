const userController = require('../controllers/userController');
const User = require('../models/userModel');
const mongoose = require('mongoose');
const { validateToken } = require('../authUtils');
const ProposalSubmission = require('../models/proposalSubmission'); // adjust path if needed
const ResearchAreaProfile  = require('../models/researchAreaProfile');
const proposalSubmissionController = require('../controllers/proposalSubmissionController');
const researchAreaProfileController = require('../controllers/researchAreaProfileController');


describe('User_Model_Test', () => {
  test('backend_usermodel_should_validate_a_user_with_missing_username', async () => {
    const invalidUserData = {
      email: 'demouser@gmail.com',
      mobile: '9876543212',
      password: 'validpassword',
      role: 'Entrepreneur'
    };

    const user = new User(invalidUserData);

    await expect(user.validate()).rejects.toThrowError();
  });

  test('backend_usermodel_should_validate_a_user_with_missing_email', async () => {
    const invalidUserData = {
      userName: 'validUserName',
      mobile: '9876543212',
      password: 'validpassword',
      role: 'Entrepreneur'
    };

    const user = new User(invalidUserData);

    await expect(user.validate()).rejects.toThrowError();
  });

  test('backend_usermodel_should_validate_a_user_with_missing_mobile', async () => {
    const invalidUserData = {
      userName: 'validUserName',
      email: 'demouser@gmail.com',
      password: 'validpassword',
      role: 'Entrepreneur'
    };

    const user = new User(invalidUserData);

    await expect(user.validate()).rejects.toThrowError();
  });

  test('backend_usermodel_should_validate_a_user_with_missing_password', async () => {
    const invalidUserData = {
      userName: 'validUserName',
      email: 'demouser@gmail.com',
      mobile: '9876543212',
      role: 'Entrepreneur'
    };

    const user = new User(invalidUserData);

    await expect(user.validate()).rejects.toThrowError();
  });

  test('backend_usermodel_should_validate_a_user_with_missing_role', async () => {
    const invalidUserData = {
      userName: 'validUserName',
      email: 'demouser@gmail.com',
      mobile: '9876543212',
      password: 'validpassword',
    };

    const user = new User(invalidUserData);

    await expect(user.validate()).rejects.toThrowError();
  });
});

describe('ProposalSubmission_Model_Test', () => {

  test('backend_proposalSubmissionModel_should_validate_submission_with_all_required_fields', async () => {
    const validSubmission = new ProposalSubmission({
      userId: new mongoose.Types.ObjectId(),
      userName: 'Jane Doe',
      researchProfileId: new mongoose.Types.ObjectId(),
      submissionDate: new Date(),
      priorExperience: 'Worked on 2 AI projects',
      proposalSummary: 'Summary of the proposed research in AI',
      contributionPlan: 'I will contribute by writing key modules',
      expectedTimeline: '6 months',
      status: 1,
      proposalFile: 'path/to/proposal.pdf',
    });

    await expect(validSubmission.validate()).resolves.toBeUndefined();
  });

  test('backend_proposalSubmissionModel_should_throw_validation_error_when_userId_is_missing', async () => {
    const invalidSubmission = new ProposalSubmission({
      userName: 'Jane Doe',
      researchProfileId: new mongoose.Types.ObjectId(),
      submissionDate: new Date(),
      priorExperience: 'Worked on 2 AI projects',
      proposalSummary: 'Summary',
      contributionPlan: 'Plan',
      expectedTimeline: '6 months',
      proposalFile: 'path/to/proposal.pdf',
    });

    await expect(invalidSubmission.validate()).rejects.toThrowError();
  });

  test('backend_proposalSubmissionModel_should_throw_validation_error_when_userName_is_missing', async () => {
    const invalidSubmission = new ProposalSubmission({
      userId: new mongoose.Types.ObjectId(),
      researchProfileId: new mongoose.Types.ObjectId(),
      submissionDate: new Date(),
      priorExperience: 'Worked on 2 AI projects',
      proposalSummary: 'Summary',
      contributionPlan: 'Plan',
      expectedTimeline: '6 months',
      proposalFile: 'path/to/proposal.pdf',
    });

    await expect(invalidSubmission.validate()).rejects.toThrowError();
  });

  test('backend_proposalSubmissionModel_should_throw_validation_error_when_researchProfileId_is_missing', async () => {
    const invalidSubmission = new ProposalSubmission({
      userId: new mongoose.Types.ObjectId(),
      userName: 'Jane Doe',
      submissionDate: new Date(),
      priorExperience: 'Worked on 2 AI projects',
      proposalSummary: 'Summary',
      contributionPlan: 'Plan',
      expectedTimeline: '6 months',
      proposalFile: 'path/to/proposal.pdf',
    });

    await expect(invalidSubmission.validate()).rejects.toThrowError();
  });

  test('backend_proposalSubmissionModel_should_throw_validation_error_when_proposalFile_is_missing', async () => {
    const invalidSubmission = new ProposalSubmission({
      userId: new mongoose.Types.ObjectId(),
      userName: 'Jane Doe',
      researchProfileId: new mongoose.Types.ObjectId(),
      submissionDate: new Date(),
      priorExperience: 'Worked on 2 AI projects',
      proposalSummary: 'Summary',
      contributionPlan: 'Plan',
      expectedTimeline: '6 months',
    });

    await expect(invalidSubmission.validate()).rejects.toThrowError();
  });

});

describe('ResearchAreaProfile_Model_Test', () => {

  test('backend_researchAreaProfileModel_should_validate_a_profile_with_all_required_fields', async () => {
    const validProfileData = {
      mentorId: new mongoose.Types.ObjectId(),
      title: 'AI in Healthcare',
      fieldOfStudy: 'Artificial Intelligence',
      objective: 'Improve diagnostics using AI algorithms',
      collaborationType: 'long-term',
      expectedOutcome: 'Published journal + prototype system'
    };

    const profile = new ResearchAreaProfile(validProfileData);
    await expect(profile.validate()).resolves.toBeUndefined();
  });

  test('backend_researchAreaProfileModel_should_throw_error_when_mentorId_is_missing', async () => {
    const invalidProfileData = {
      title: 'AI in Healthcare',
      fieldOfStudy: 'Artificial Intelligence',
      objective: 'Improve diagnostics using AI algorithms',
      collaborationType: 'long-term',
      expectedOutcome: 'Published journal + prototype system'
    };

    const profile = new ResearchAreaProfile(invalidProfileData);
    await expect(profile.validate()).rejects.toThrowError();
  });

  test('backend_researchAreaProfileModel_should_throw_error_when_title_is_missing', async () => {
    const invalidProfileData = {
      mentorId: new mongoose.Types.ObjectId(),
      fieldOfStudy: 'Artificial Intelligence',
      objective: 'Improve diagnostics using AI algorithms',
      collaborationType: 'long-term',
      expectedOutcome: 'Published journal + prototype system'
    };

    const profile = new ResearchAreaProfile(invalidProfileData);
    await expect(profile.validate()).rejects.toThrowError();
  });

  test('backend_researchAreaProfileModel_should_throw_error_when_fieldOfStudy_is_missing', async () => {
    const invalidProfileData = {
      mentorId: new mongoose.Types.ObjectId(),
      title: 'AI in Healthcare',
      objective: 'Improve diagnostics using AI algorithms',
      collaborationType: 'long-term',
      expectedOutcome: 'Published journal + prototype system'
    };

    const profile = new ResearchAreaProfile(invalidProfileData);
    await expect(profile.validate()).rejects.toThrowError();
  });

  test('backend_researchAreaProfileModel_should_throw_error_when_objective_is_missing', async () => {
    const invalidProfileData = {
      mentorId: new mongoose.Types.ObjectId(),
      title: 'AI in Healthcare',
      fieldOfStudy: 'Artificial Intelligence',
      collaborationType: 'long-term',
      expectedOutcome: 'Published journal + prototype system'
    };

    const profile = new ResearchAreaProfile(invalidProfileData);
    await expect(profile.validate()).rejects.toThrowError();
  });

  test('backend_researchAreaProfileModel_should_throw_error_when_collaborationType_is_missing', async () => {
    const invalidProfileData = {
      mentorId: new mongoose.Types.ObjectId(),
      title: 'AI in Healthcare',
      fieldOfStudy: 'Artificial Intelligence',
      objective: 'Improve diagnostics using AI algorithms',
      expectedOutcome: 'Published journal + prototype system'
    };

    const profile = new ResearchAreaProfile(invalidProfileData);
    await expect(profile.validate()).rejects.toThrowError();
  });

  test('backend_researchAreaProfileModel_should_throw_error_when_expectedOutcome_is_missing', async () => {
    const invalidProfileData = {
      mentorId: new mongoose.Types.ObjectId(),
      title: 'AI in Healthcare',
      fieldOfStudy: 'Artificial Intelligence',
      objective: 'Improve diagnostics using AI algorithms',
      collaborationType: 'long-term'
    };

    const profile = new ResearchAreaProfile(invalidProfileData);
    await expect(profile.validate()).rejects.toThrowError();
  });

});


describe('getUserByEmailAndPassword_Test', () => {
  test('backend_getuserbyemailandpassword_in_usercontroller_should_return_200_status_code_when_user_found', async () => {
    const req = { 
      body: {   
        email: 'test@example.com',
        password: 'password123'
      } 
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    const user = {
      userName: 'TestUser',
      role: 'user',
      _id: new mongoose.Types.ObjectId()
    };
    User.findOne = jest.fn().mockResolvedValue(user);

    await userController.getUserByEmailAndPassword(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

  });
  test('backend_getuserbyemailandpassword_in_usercontroller_should_return_404_status_code_when_user_not_found', async () => {
    const req = { 
      body: {   
        email: 'nonexistent@example.com',
        password: 'password123'
      } 
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    User.findOne = jest.fn().mockResolvedValue(null);

    await userController.getUserByEmailAndPassword(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
  });

  test('backend_getuserbyemailandpassword_in_usercontroller_should_return_500_status_code_when_internal_server_error_occurs', async () => {
    const req = { 
      body: {   
        email: 'test@example.com',
        password: 'password123'
      } 
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    User.findOne = jest.fn().mockRejectedValue(new Error('Internal Server Error'));

    await userController.getUserByEmailAndPassword(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('addUser_Test', () => {
  test('backend_add_user_in_usercontroller_should_return_200_status_code_when_user_added_successfully', async () => {
    const req = { 
      body: {   
        userName: 'NewUser',
        email: 'newuser@example.com',
        password: 'password123',
        role: 'Entrepreneur',
        mobile:'9876543212'
      } 
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    User.create = jest.fn().mockResolvedValue(req.body);

    await userController.addUser(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
  });

  test('backend_add_user_in_usercontroller_should_return_500_status_code_when_internal_server_error_occurs', async () => {
    const req = { 
      body: {   
        userName: 'NewUser',
        email: 'newuser@example.com',
        password: 'password123',
        role: 'Entrepreneur',
        mobile:'9876544321'
      } 
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    User.create = jest.fn().mockRejectedValue(new Error('Internal Server Error'));

    await userController.addUser(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});

describe('proposalSubmissionController', () => {

  describe('getSubmissionsByUserId', () => {
    test('backend_getSubmissionsByUserId_in_proposalSubmissionController_should_return_200_with_data', async () => {
      const submissions = [{ _id: 'sub1', userId: 'user1', userName: 'Jane Doe' }];
      const req = { params: { userId: 'user1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.find = jest.fn().mockReturnValue({ populate: jest.fn().mockResolvedValue(submissions) });

      await proposalSubmissionController.getSubmissionsByUserId(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
    });

    test('backend_getSubmissionsByUserId_in_proposalSubmissionController_should_return_500_on_error', async () => {
      const req = { params: { userId: 'user1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
      ProposalSubmission.find = jest.fn().mockRejectedValue(new Error('DB error'));

      await proposalSubmissionController.getSubmissionsByUserId(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('getProposalSubmissionById', () => {
    test('backend_getProposalSubmissionById_in_proposalSubmissionController_should_return_200_if_submission_found', async () => {
      const submission = { _id: 'sub1', userId: 'user1' };
      const req = { params: { id: 'sub1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findById = jest.fn().mockReturnValue({ populate: jest.fn().mockResolvedValue(submission) });

      await proposalSubmissionController.getProposalSubmissionById(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
    });

    test('backend_getProposalSubmissionById_in_proposalSubmissionController_should_return_404_if_submission_not_found', async () => {
      const req = { params: { id: 'nonexistent' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findById = jest.fn().mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });

      await proposalSubmissionController.getProposalSubmissionById(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Cannot find any proposal submission' });
    });

    test('backend_getProposalSubmissionById_in_proposalSubmissionController_should_return_500_on_internal_error', async () => {
      const req = { params: { id: 'sub1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findById = jest.fn().mockRejectedValue(new Error('Error'));

      await proposalSubmissionController.getProposalSubmissionById(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('addProposalSubmission', () => {
    test('backend_addProposalSubmission_in_proposalSubmissionController_should_return_200_on_successful_creation', async () => {
      const req = { body: { userId: '1', userName: 'John', proposalFile: 'path.pdf' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.create = jest.fn().mockResolvedValue(req.body);

      await proposalSubmissionController.addProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: 'Proposal submission added successfully' });
    });

    test('backend_addProposalSubmission_in_proposalSubmissionController_should_return_500_on_failure', async () => {
      const req = { body: {} };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.create = jest.fn().mockRejectedValue(new Error('Error'));

      await proposalSubmissionController.addProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('updateProposalSubmission', () => {
    test('backend_updateProposalSubmission_in_proposalSubmissionController_should_return_200_on_successful_update', async () => {
      const req = { params: { id: 'sub1' }, body: { userName: 'Updated Name' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findByIdAndUpdate = jest.fn().mockResolvedValue(req.body);

      await proposalSubmissionController.updateProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
    });

    test('backend_updateProposalSubmission_in_proposalSubmissionController_should_return_404_if_submission_not_found', async () => {
      const req = { params: { id: 'notfound' }, body: {} };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findByIdAndUpdate = jest.fn().mockResolvedValue(null);

      await proposalSubmissionController.updateProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    test('backend_updateProposalSubmission_in_proposalSubmissionController_should_return_500_on_error', async () => {
      const req = { params: { id: 'sub1' }, body: {} };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findByIdAndUpdate = jest.fn().mockRejectedValue(new Error('DB error'));

      await proposalSubmissionController.updateProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('deleteProposalSubmission', () => {
    test('backend_deleteProposalSubmission_in_proposalSubmissionController_should_return_200_on_successful_deletion', async () => {
      const req = { params: { id: 'sub1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findByIdAndDelete = jest.fn().mockResolvedValue({ _id: 'sub1' });

      await proposalSubmissionController.deleteProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(200);
    });

    test('backend_deleteProposalSubmission_in_proposalSubmissionController_should_return_404_if_submission_not_found', async () => {
      const req = { params: { id: 'nonexistent' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findByIdAndDelete = jest.fn().mockResolvedValue(null);

      await proposalSubmissionController.deleteProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(404);
    });

    test('backend_deleteProposalSubmission_in_proposalSubmissionController_should_return_500_on_error', async () => {
      const req = { params: { id: 'sub1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ProposalSubmission.findByIdAndDelete = jest.fn().mockRejectedValue(new Error('DB error'));

      await proposalSubmissionController.deleteProposalSubmission(req, res);
      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

});


describe('researchAreaProfileController', () => {

  describe('getAllResearchAreaProfiles', () => {
    test('backend_getAllResearchAreaProfiles_in_researchAreaProfileController_should_return_200_with_all_profiles', async () => {
      const profiles = [
        { _id: 'p1', title: 'AI Research' },
        { _id: 'p2', title: 'BioTech Research' },
      ];
      const req = {};
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.find = jest.fn().mockReturnValue({
        populate: jest.fn().mockResolvedValue(profiles),
      });

      await researchAreaProfileController.getAllResearchAreaProfiles(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(profiles);
    });

    test('backend_getAllResearchAreaProfiles_in_researchAreaProfileController_should_return_500_on_error', async () => {
      const req = {};
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.find = jest.fn().mockRejectedValue(new Error('DB error'));

      await researchAreaProfileController.getAllResearchAreaProfiles(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('getResearchAreaProfileById', () => {
    test('backend_getResearchAreaProfileById_in_researchAreaProfileController_should_return_200_if_profile_found', async () => {
      const profile = { _id: 'p1', title: 'AI Research' };
      const req = { params: { id: 'p1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findById = jest.fn().mockReturnValue({
        populate: jest.fn().mockResolvedValue(profile),
      });

      await researchAreaProfileController.getResearchAreaProfileById(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(profile);
    });

    test('backend_getResearchAreaProfileById_in_researchAreaProfileController_should_return_404_if_not_found', async () => {
      const req = { params: { id: 'notfound' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findById = jest.fn().mockReturnValue({
        populate: jest.fn().mockResolvedValue(null),
      });

      await researchAreaProfileController.getResearchAreaProfileById(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Cannot find any research area profile' });
    });

    test('backend_getResearchAreaProfileById_in_researchAreaProfileController_should_return_500_on_error', async () => {
      const req = { params: { id: 'p1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findById = jest.fn().mockRejectedValue(new Error('DB error'));

      await researchAreaProfileController.getResearchAreaProfileById(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('addResearchAreaProfile', () => {
    test('backend_addResearchAreaProfile_in_researchAreaProfileController_should_return_200_on_successful_addition', async () => {
      const req = {
        body: {
          mentorId: 'mentor1',
          title: 'Quantum Research',
          fieldOfStudy: 'Quantum Physics',
          objective: 'Quantum Communication',
          collaborationType: 'thesis support',
          expectedOutcome: 'Publication in QJ',
        },
      };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.create = jest.fn().mockResolvedValue(req.body);

      await researchAreaProfileController.addResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: 'Research area profile added successfully' });
    });

    test('backend_addResearchAreaProfile_in_researchAreaProfileController_should_return_500_on_error', async () => {
      const req = { body: {} };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.create = jest.fn().mockRejectedValue(new Error('Validation error'));

      await researchAreaProfileController.addResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('updateResearchAreaProfile', () => {
    test('backend_updateResearchAreaProfile_in_researchAreaProfileController_should_return_200_on_successful_update', async () => {
      const req = {
        params: { id: 'p1' },
        body: { title: 'Updated Title' },
      };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findByIdAndUpdate = jest.fn().mockResolvedValue(req.body);

      await researchAreaProfileController.updateResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: 'Research area profile updated successfully' });
    });

    test('backend_updateResearchAreaProfile_in_researchAreaProfileController_should_return_404_if_profile_not_found', async () => {
      const req = { params: { id: 'notfound' }, body: {} };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findByIdAndUpdate = jest.fn().mockResolvedValue(null);

      await researchAreaProfileController.updateResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Cannot find any research area profile' });
    });

    test('backend_updateResearchAreaProfile_in_researchAreaProfileController_should_return_500_on_error', async () => {
      const req = { params: { id: 'p1' }, body: {} };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findByIdAndUpdate = jest.fn().mockRejectedValue(new Error('DB error'));

      await researchAreaProfileController.updateResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('deleteResearchAreaProfile', () => {
    test('backend_deleteResearchAreaProfile_in_researchAreaProfileController_should_return_200_on_successful_deletion', async () => {
      const req = { params: { id: 'p1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findByIdAndDelete = jest.fn().mockResolvedValue({ _id: 'p1' });

      await researchAreaProfileController.deleteResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ message: 'Research area profile deleted successfully' });
    });

    test('backend_deleteResearchAreaProfile_in_researchAreaProfileController_should_return_404_if_profile_not_found', async () => {
      const req = { params: { id: 'nonexistent' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findByIdAndDelete = jest.fn().mockResolvedValue(null);

      await researchAreaProfileController.deleteResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'Cannot find any research area profile' });
    });

    test('backend_deleteResearchAreaProfile_in_researchAreaProfileController_should_return_500_on_error', async () => {
      const req = { params: { id: 'p1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.findByIdAndDelete = jest.fn().mockRejectedValue(new Error('DB error'));

      await researchAreaProfileController.deleteResearchAreaProfile(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

  describe('getResearchAreaProfilesByMentorId', () => {
    test('backend_getResearchAreaProfilesByMentorId_in_researchAreaProfileController_should_return_200_with_profiles', async () => {
      const req = { params: { mentorId: 'mentor1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
      const profiles = [
        { _id: 'p1', title: 'AI', mentorId: 'mentor1' },
        { _id: 'p2', title: 'ML', mentorId: 'mentor1' },
      ];

      ResearchAreaProfile.find = jest.fn().mockReturnValue({
        populate: jest.fn().mockResolvedValue(profiles),
      });

      await researchAreaProfileController.getResearchAreaProfilesByMentorId(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(profiles);
    });

    test('backend_getResearchAreaProfilesByMentorId_in_researchAreaProfileController_should_return_500_on_error', async () => {
      const req = { params: { mentorId: 'mentor1' } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      ResearchAreaProfile.find = jest.fn().mockRejectedValue(new Error('DB error'));

      await researchAreaProfileController.getResearchAreaProfilesByMentorId(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });

});

describe('validateToken', () => {
 
  test('backend_validatetoken_function_in_authutils_should_respond_with_400_status_for_invalidtoken', () => {
    // Mock the req, res, and next objects
    const req = {
      header: jest.fn().mockReturnValue('invalidToken'),
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    // Call the validateToken function
    validateToken(req, res, next);

    // Assertions
    expect(res.status).toHaveBeenCalledWith(400);
  });

  test('backend_validatetoken_function_in_authutils_should_respond_with_400_status_for_no_token', () => {
    // Mock the req, res, and next objects
    const req = {
      header: jest.fn().mockReturnValue(null),
    };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    // Call the validateToken function
    validateToken(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
  });
});