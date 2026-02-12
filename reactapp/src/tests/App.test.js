import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from 'react-query';
import store from '../store';
import Login from '../Components/Login';
import '@testing-library/jest-dom/extend-expect';
import axios from 'axios';
import Signup from '../Components/Signup';
import ErrorPage from '../Components/ErrorPage';
import HomePage from '../Components/HomePage';
import MentorNavbar from '../MentorComponents/MentorNavbar';
import ResearchAreaProfileForm from '../MentorComponents/ResearchAreaProfileForm';
import ResearcherNavbar from '../ResearcherComponents/ResearcherNavbar';
import SubmitProposal from '../ResearcherComponents/SubmitProposal';
import ViewResearchOpportunities from '../ResearcherComponents/ViewResearchOpportunities';
import ProposalSubmissions from '../MentorComponents/ProposalSubmissions';
jest.mock('axios');
 
// Setup QueryClient
const queryClient = new QueryClient();
 
describe('Login Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderLoginComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <Login {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
 
  test('frontend_login_component_renders_the_with_login_heading', () => {
    renderLoginComponent();
 
 
    const loginHeadings = screen.getAllByText(/Login/i);
    expect(loginHeadings.length).toBeGreaterThan(0);
 
  });
 
 
  test('frontend_login_component_displays_validation_messages_when_login_button_is_clicked_with_empty_fields', () => {
    renderLoginComponent();
 
    fireEvent.click(screen.getByRole('button', { name: /Login/i }));
 
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });
 
   
});
 
describe('Signup Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderSignupComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <Signup {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
  test('frontend_signup_component_renders_with_signup_heading', () => {
    renderSignupComponent();
 
    const signupHeadings = screen.getAllByText(/Signup/i);
   expect(signupHeadings.length).toBeGreaterThan(0);
 
  });
 
  test('frontend_signup_component_displays_validation_messages_when_submit_button_is_clicked_with_empty_fields', () => {
    renderSignupComponent();
 
    fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
 
    expect(screen.getByText('User Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Mobile Number is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(screen.getByText('Confirm Password is required')).toBeInTheDocument();
  });
 
  test('frontend_signup_component_displays_error_when_passwords_do_not_match', () => {
    renderSignupComponent();
 
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText('Confirm Password'), { target: { value: 'password456' } });
    fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
 
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
  });
});
 
 
describe('ErrorPage Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  const renderErrorComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <ErrorPage {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
  test('frontend_errorpage_component_renders_with_error_heading', () => {
    renderErrorComponent();
    const headingElement = screen.getByText(/Oops! Something Went Wrong/i);
    expect(headingElement).toBeInTheDocument();
  });
 
  test('frontend_errorpage_component_renders_with_error_content', () => {
    renderErrorComponent();
    const paragraphElement = screen.getByText(/Please try again later./i);
    expect(paragraphElement).toBeInTheDocument();
  });
});
 
describe('Home Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderHomeComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <HomePage {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_home_component_renders_with_heading_researchCollab', () => {
    renderHomeComponent();
    const headingElement = screen.getAllByText(/ResearchCollab/i);
    expect(headingElement.length).toBeGreaterThan(0);
  });
 
  test('frontend_home_component_renders_with_contact_us', () => {
    renderHomeComponent();
    const headingElement = screen.getAllByText(/Contact Us/i);
    expect(headingElement.length).toBeGreaterThan(0);
  });
});
 
describe('MentorNavbar Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderMentorNavbarComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <MentorNavbar {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_mentor_navbar_component_renders_with_home', () => {
    renderMentorNavbarComponent();
    const home = screen.getAllByText('Home');
    expect(home.length).toBeGreaterThan(0);
  });
 
  test('frontend_mentor_navbar_component_renders_with_research_topics', () => {
    renderMentorNavbarComponent();
    const profiles = screen.getAllByText('Research Topics');
    expect(profiles.length).toBeGreaterThan(0);
  });
 
  test('frontend_mentor_navbar_component_renders_with_logout', () => {
    renderMentorNavbarComponent();
    const logout = screen.getAllByText('Logout');
    expect(logout.length).toBeGreaterThan(0);
  });
});
 
describe('ResearcherNavbar Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderResearcherNavbarComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <ResearcherNavbar {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_researcher_navbar_component_renders_with_home', () => {
    renderResearcherNavbarComponent();
    const home = screen.getAllByText('Home');
    expect(home.length).toBeGreaterThan(0);
  });
 
  test('frontend_researcher_navbar_component_renders_with_mentor_topics', () => {
    renderResearcherNavbarComponent();
    const mentor = screen.getAllByText('Mentor Topics');
    expect(mentor.length).toBeGreaterThan(0);
  });
 
  test('frontend_researcher_navbar_component_renders_with_logout', () => {
    renderResearcherNavbarComponent();
    const logout = screen.getAllByText('Logout');
    expect(logout.length).toBeGreaterThan(0);
  });
});
 
 
describe('SubmitProposal Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderSubmitProposalComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <SubmitProposal {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_submit_proposal_component_displays_error_when_submitting_with_empty_fields', () => {
    renderSubmitProposalComponent();
 
    fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
 
    expect(screen.getByText(/PriorExperience is required/i)).toBeInTheDocument();
    expect(screen.getByText(/ProposalSummary is required/i)).toBeInTheDocument();
    expect(screen.getByText(/ContributionPlan is required/i)).toBeInTheDocument();
    expect(screen.getByText(/ExpectedTimeline is required/i)).toBeInTheDocument();
    expect(screen.getByText(/File is required/i)).toBeInTheDocument();
  });
 
  test('frontend_submit_proposal_component_renders_with_heading', () => {
    renderSubmitProposalComponent();
 
    const heading = screen.getByText('Submit Your Research Proposal');
    expect(heading).toBeInTheDocument();
  });
 
  test('frontend_submit_proposal_component_renders_with_logout', () => {
    renderSubmitProposalComponent();
 
    const logout = screen.getAllByText('Logout');
    expect(logout.length).toBeGreaterThan(0);
  });
});
 
describe('ViewResearchOpportunities Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderViewResearchOpportunitiesComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <ViewResearchOpportunities {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_view_research_opportunities_component_renders_with_table', () => {
    renderViewResearchOpportunitiesComponent();
 
    const tableElement = screen.getByRole('table');
    expect(tableElement).toBeInTheDocument();
  });
 
  test('frontend_view_research_opportunities_component_renders_with_logout', () => {
    renderViewResearchOpportunitiesComponent();
 
    const logout = screen.getAllByText('Logout');
    expect(logout.length).toBeGreaterThan(0);
  });
 
  test('frontend_view_research_opportunities_component_renders_with_heading', () => {
    renderViewResearchOpportunitiesComponent();
 
    const heading = screen.getAllByText('Available Research Opportunities');
    expect(heading.length).toBeGreaterThan(0);
  });
});
 
describe('ProposalSubmissions Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderProposalSubmissionsComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <ProposalSubmissions {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_mentor_proposal_submissions_component_renders_with_table', () => {
    renderProposalSubmissionsComponent();
 
    const tableElement = screen.getByRole('table');
    expect(tableElement).toBeInTheDocument();
  });
 
  test('frontend_mentor_proposal_submissions_component_renders_with_logout', () => {
    renderProposalSubmissionsComponent();
 
    const logout = screen.getAllByText('Logout');
    expect(logout.length).toBeGreaterThan(0);
  });
 
  test('frontend_mentor_proposal_submissions_component_renders_with_heading', () => {
    renderProposalSubmissionsComponent();
 
    const heading = screen.getAllByText('Research Proposals for Review');
    expect(heading.length).toBeGreaterThan(0);
  });
});
 
describe('ResearchAreaProfileForm Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
 
  const renderResearchAreaProfileFormComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <Router>
            <ResearchAreaProfileForm {...props} />
          </Router>
        </QueryClientProvider>
      </Provider>
    );
  };
 
  test('frontend_research_area_profile_form_displays_error_when_submitting_with_empty_fields', () => {
    renderResearchAreaProfileFormComponent();
 
    fireEvent.click(screen.getByRole('button', { name: /Add Topic/i }));
 
    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(screen.getByText('Field of study is required')).toBeInTheDocument();
    expect(screen.getByText('Objective is required')).toBeInTheDocument();
    expect(screen.getByText('Collaboration type is required')).toBeInTheDocument();
    expect(screen.getByText('Outcome is required')).toBeInTheDocument();
  });
 
  test('frontend_research_area_profile_form_renders_with_heading', () => {
    renderResearchAreaProfileFormComponent();
 
    const heading = screen.getByText('Create New Research Topic');
    expect(heading).toBeInTheDocument();
  });
 
  test('frontend_research_area_profile_form_component_renders_with_logout', () => {
    renderResearchAreaProfileFormComponent();
 
    const logout = screen.getAllByText('Logout');
    expect(logout.length).toBeGreaterThan(0);
  });
});
 