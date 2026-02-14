import { Navigate } from 'react-router-dom'
import PrivateRoute from '../Components/PrivateRoute'
import HomePage from '../Components/HomePage'
import ViewResearchProfiles from '../MentorComponents/ViewResearchProfiles'

const SharedRoutes = {
    element: <PrivateRoute requiredLevel="LEVEL_3" />,
    children: [
        { index: true, element: <Navigate to="/home" /> },
        { path: "home", element: <HomePage /> },
        { path: "view-topics", element: <ViewResearchProfiles /> }
    ]
};

export default SharedRoutes;