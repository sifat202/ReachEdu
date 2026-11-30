
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import Api from '../Api/Api';

const CourseDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getCourse = async () => {
            try {
                const result = await Api.get(`/courses/${id}`);
                setCourse(result.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        getCourse();
    }, [id]);

    if (loading) {
        return <p className="text-center mt-20">Loading course...</p>;
    }

    if (!course) {
        return <p className="text-center mt-20">Course not found.</p>;
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">

            {/* Course Banner */}
            <div className="bg-primary text-primary-content rounded-2xl p-8 md:p-14">
                <p className="uppercase tracking-widest text-sm font-semibold opacity-80">
                    {course.category}
                </p>

                <h1 className="text-3xl md:text-5xl font-bold mt-4">
                    {course.title}
                </h1>

                <p className="mt-5 text-base md:text-lg opacity-90">
                    {course.description}
                </p>
            </div>

            {/* Course Information */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

                <div className="bg-base-200 rounded-xl p-6">
                    <p className="text-sm opacity-60">Instructor</p>
                    <h2 className="font-bold mt-2 break-all">
                        {course.authorEmail}
                    </h2>
                </div>

                <div className="bg-base-200 rounded-xl p-6">
                    <p className="text-sm opacity-60">Category</p>
                    <h2 className="font-bold mt-2">
                        {course.category}
                    </h2>
                </div>

                <div className="bg-base-200 rounded-xl p-6">
                    <p className="text-sm opacity-60">Course Price</p>
                    <h2 className="text-2xl font-bold mt-2">
                        ৳{course.price}
                    </h2>
                </div>

            </div>

            {/* Get Course Button */}
            <div className="mt-10 text-center">
                <button
                    onClick={() => navigate(`/getcourse/${id}`)}
                    className="btn btn-primary btn-lg w-full sm:w-auto px-12"
                >
                    Get Course
                </button>
            </div>

        </div>
    );
};

export default CourseDetails;
