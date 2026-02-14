import PrivateRoute from '../Components/PrivateRoute'
import SubmitProposal from '../ResearcherComponents/SubmitProposal'
import MySubmissions from '../ResearcherComponents/MySubmissions'

const ResearcherRoutes = {
    element: <PrivateRoute requiredLevel="LEVEL_2" />,
    children: [
        { path: "submit-proposal/:id", element: <SubmitProposal /> },
        { path: "my-proposals", element: <MySubmissions /> }
    ]
};

export default ResearcherRoutes;