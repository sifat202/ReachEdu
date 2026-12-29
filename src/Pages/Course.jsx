import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Auth/AuthContext';
import Api from '../Api/Api';
import CourseCard from '../Components/CourseCard';

const Course = () => {
    const { user } = useContext(AuthContext);
    const [boughtCourses, setBoughtCourses] = useState([]);

    console.log(boughtCourses);

    useEffect(() => {
        if (!user?.email) return;

        Api.get(`/getuser/${user.email}`)
            .then((res) => {
                const courseIds = res.data?.boughtCourses || [];
                return Api.post('/courses/by-ids', { ids: courseIds });
            })
            .then((res) => {
                setBoughtCourses(res.data);
            })
            .catch((err) => {
                console.error(err);
            });
    }, [user?.email]);

    return (
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {boughtCourses.map(course => (
        <CourseCard
            key={course._id}
            course={course}
            mode="owned"
        />
    ))}
</div>
    );
};

export default Course;