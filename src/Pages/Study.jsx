
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import Api from '../Api/Api';

const Study = () => {
    const { courseId } = useParams();

    const [course, setCourse] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const getCourse = async () => {
            try {
                const result = await Api.get(`/study/${courseId}`);
                setCourse(result.data);
            } catch (error) {
                console.log(error);
                setError(
                    error.response?.data?.message ||
                    'Failed to load course.'
                );
            } finally {
                setLoading(false);
            }
        };

        getCourse();
    }, [courseId]);

    if (loading) {
        return (
            <p className="text-center mt-20">
                Loading your course...
            </p>
        );
    }

    if (error || !course) {
        return (
            <p className="text-center mt-20 text-error">
                {error || 'Course not found.'}
            </p>
        );
    }

    const totalPages = course.document.length;
    const page = course.document[currentPage];
    const progress = ((currentPage + 1) / totalPages) * 100;

    const nextPage = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(currentPage + 1);
        }
    };

    const previousPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">

            {/* Course Heading */}
            <div className="mb-8">
                <h1 className="text-2xl md:text-4xl font-bold">
                    {course.title}
                </h1>

                <p className="text-base-content/60 mt-2">
                    By {course.authorEmail}
                </p>
            </div>

            {/* Progress */}
            <div className="mb-8">
                <div className="flex justify-between text-sm mb-2">
                    <span>Course Progress</span>

                    <span>
                        {Math.round(progress)}%
                    </span>
                </div>

                <progress
                    className="progress progress-primary w-full"
                    value={progress}
                    max="100"
                />
            </div>

            {/* Document Page */}
            <div className="bg-base-100 border border-base-300 rounded-xl p-6 md:p-10 min-h-[400px]">

                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl md:text-2xl font-bold">
                        {course.title}
                    </h2>

                    <span className="badge badge-primary">
                        Page {page.page} / {totalPages}
                    </span>
                </div>

                <div className="text-base md:text-lg leading-8 whitespace-pre-wrap break-words">
                    {page.content}
                </div>

            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8 gap-4">

                <button
                    onClick={previousPage}
                    disabled={currentPage === 0}
                    className="btn btn-outline"
                >
                    Previous
                </button>

                {currentPage === totalPages - 1 ? (
                    <span className="text-success font-semibold text-sm">
                        All pages viewed!
                    </span>
                ) : (
                    <button
                        onClick={nextPage}
                        className="btn btn-primary"
                    >
                        Next Page
                    </button>
                )}

            </div>

        </div>
    );
};

export default Study;
