import PrivateRoute from '../Components/PrivateRoute'
import ResearchAreaProfileForm from '../MentorComponents/ResearchAreaProfileForm'
import ProposalSubmissions from '../MentorComponents/ProposalSubmissions'

const MentorRoutes = {
    element: <PrivateRoute requiredLevel="LEVEL_1" />,
    children: [
        { path: "add-topic", element: <ResearchAreaProfileForm /> },
        { path: "add-topic/:id", element: <ResearchAreaProfileForm /> },
        { path: "view-proposals", element: <ProposalSubmissions /> }
    ]
};

export default MentorRoutes;