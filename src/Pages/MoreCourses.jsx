import React, { useEffect, useState } from 'react';
import Api from '../Api/Api';
import CourseCard from '../Components/CourseCard';

const MoreCourses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    console.log(courses)

    useEffect(() => {
        let isMounted = true;

        const getCourses = async () => {
            try {
                const result = await Api.get('/courses');
                if (!isMounted) return;

                const payload = result?.data;
                const courseList = Array.isArray(payload)
                    ? payload
                    : Array.isArray(payload?.courses)
                        ? payload.courses
                        : Array.isArray(payload?.data)
                            ? payload.data
                            : [];

                setCourses(courseList);
                setError('');
            } catch (err) {
                if (!isMounted) return;
                setError('Failed to load courses.');
                setCourses([]);
                console.log(err);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        getCourses();

        return () => {
            isMounted = false;
        };
    }, []);

    if (loading) {
        return <p className="text-center mt-20">Loading courses...</p>;
    }

    if (error) {
        return <p className="text-center mt-20 text-red-500">{error}</p>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-8">
                Explore Courses
            </h1>

            {courses.length === 0 ? (
                <p className="text-center text-gray-500">
                    No courses are available yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {courses.map(course => (
                        <CourseCard
                            key={course._id}
                            course={course}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default MoreCourses;