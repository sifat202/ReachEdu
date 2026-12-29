
import React, { useContext, useState } from 'react';
import { useParams } from 'react-router';
import { AuthContext } from '../Auth/AuthContext';
import Api from '../Api/Api';

const GetCourse = () => {
    const { user } = useContext(AuthContext);
    const { id } = useParams();

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleGetCourse = async () => {
        if (!user) {
            setMessage('Please log in first.');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const result = await Api.post(`/getcourse/${id}`);

            setMessage(result.data.message);

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || 'Something went wrong.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto px-4 py-16 text-center">

            <h1 className="text-3xl font-bold mb-4">
                Get This Course
            </h1>

            <p className="text-base-content/70 mb-8">
                Confirm your enrollment to get access to this course.
            </p>

            {message && (
                <p className="mb-5 font-semibold">
                    {message}
                </p>
            )}

            <button
                onClick={handleGetCourse}
                disabled={loading}
                className="btn btn-primary w-full"
            >
                {loading ? 'Processing...' : 'Confirm Enrollment'}
            </button>

        </div>
    );
};

export default GetCourse;
