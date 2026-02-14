import Login from '../Components/Login'
import Signup from '../Components/Signup'
import ForgotPassword from '../Components/ForgotPassword'

const CommonRoutes = [
    { path: "login", element: <Login /> },
    { path: "signup", element: <Signup /> },
    { path: "forgot-password", element: <ForgotPassword /> }
];

export default CommonRoutes;