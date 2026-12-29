import { createBrowserRouter } from "react-router"
import Homelayout from "../Homelayout/Homelayout"
import Home from "../Pages/Home"
import Tracks from "../Pages/Tracks";
import Course from "../Pages/Course";
import MoreCourses from "../Pages/MoreCourses";
import Login from "../Authlayout/Login";
import Dashboard from "../Pages/Dashboard";
import TeacherRoute from "./RouteProtections/TeacherRoute";
import Upload from "../Pages/Upload";
import Revenue from "../Pages/Revenue";
import CourseDetails from "../Pages/CourseDetails";
import GetCourse from "../Components/GetCourse";
import Study from "../Pages/Study";
// import Register from "../Authlayout/Register";

const router = createBrowserRouter([
{
    path:"/",
    element:<Homelayout></Homelayout>,
    children:[
        {
            index:true,
            element:<Home></Home>
        },
        {
            path:'tracks',
            element:<Tracks>
            </Tracks>
        },
        {
            path:'course',
            element:<Course></Course>
        },
        {
            path:'more-courses',
            element:<MoreCourses></MoreCourses>     
        },
        {
            path:'/courses/:id',
            element:<CourseDetails></CourseDetails>
        },
        {
        path:'/getcourse/:id',
        element:<GetCourse></GetCourse>
        },
        {
            path:'study/:courseId',
            element:<Study></Study>
        },
        {
            path:'login',
            element:<Login></Login>
        },
        {
            path:'dashboard',
            element:<Dashboard></Dashboard>
        },
        {
            path:'upload',
            element:<TeacherRoute>
                <Upload></Upload>
            </TeacherRoute>
        },
        {
            path:'revenue',
            element:<TeacherRoute>
                <Revenue></Revenue>
            </TeacherRoute>
        }
      
    ]
}
])
export default router;