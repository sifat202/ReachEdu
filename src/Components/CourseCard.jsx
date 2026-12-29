
import React from 'react';
import { useNavigate } from 'react-router';

const CourseCard = ({ course ,mode = 'explore'}) => {
    const navigate = useNavigate();

    return (
        <div className="card bg-base-100 shadow-md border border-base-300 hover:shadow-xl transition duration-300 overflow-hidden">

            <div className="h-40 bg-primary text-primary-content flex items-center justify-center p-5 text-center">
                <h2 className="text-2xl font-bold">
                    {course.title}
                </h2>
            </div>

            <div className="card-body p-5">
                <p className="text-sm text-primary font-semibold">
                    {course.category}
                </p>

                <p className="text-sm text-base-content/70 break-all">
                    By: {course.authorEmail}
                </p>

                <div className="flex justify-between items-center mt-3">
                    <span className="text-xl font-bold">
                        ৳{course.price}
                    </span>

                    <button
                        onClick={mode=='owned' ? () => navigate(`/study/${course._id}`) : () => navigate(`/courses/${course._id}`)}
                        className="btn btn-primary btn-sm"
                    >
                        {mode == 'owned' ? 'Study Now' : 'View Detail'}
                    </button>
                </div>
            </div>

        </div>
    );
};

export default CourseCard;
