
import React, { useState } from 'react';
import Api from '../Api/Api';

const splitIntoPages = (text, wordsPerPage = 500) => {
    const paragraphs = text.split(/\n+/).filter(p => p.trim());

    const pages = [];
    let currentPage = [];
    let wordCount = 0;

    paragraphs.forEach(paragraph => {
        const words = paragraph.trim().split(/\s+/);

        for (let i = 0; i < words.length; i += wordsPerPage) {
            const chunk = words.slice(i, i + wordsPerPage);

            if (wordCount + chunk.length > wordsPerPage) {
                pages.push(currentPage.join(' '));
                currentPage = [];
                wordCount = 0;
            }

            currentPage.push(chunk.join(' '));
            wordCount += chunk.length;

            if (wordCount >= wordsPerPage) {
                pages.push(currentPage.join(' '));
                currentPage = [];
                wordCount = 0;
            }
        }
    });

    if (currentPage.length > 0) {
        pages.push(currentPage.join(' '));
    }

    return pages.map((content, index) => ({
        page: index + 1,
        content
    }));
};

const Upload = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [document, setDocument] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!document.trim()) {
            setMessage('Please enter your course content.');
            return;
        }

        try {
            setLoading(true);
            setMessage('');

            const coursePages = splitIntoPages(document);

            const courseData = {
                title,
                document: coursePages,
                description,
                category,
                price: Number(price),
                currency: 'BDT'
            };

            const result = await Api.post('/courses', courseData);

            setMessage('Course uploaded successfully!');

            setTitle('');
            setDescription('');
            setCategory('');
            setPrice('');
            setDocument('');

            console.log(result.data);

        } catch (error) {
            console.log(error);
            setMessage(
                error.response?.data?.message || 'Failed to upload course.'
            );
        } finally {
            setLoading(false);
        }
    };

    const pageCount = document.trim()
        ? splitIntoPages(document).length
        : 0;

    return (
        <div className="max-w-3xl mx-auto p-5">

            <h1 className="text-3xl font-bold text-center mb-8">
                Upload a Course
            </h1>

            <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                    <label className="label font-semibold">
                        Course Title
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        placeholder="Enter course title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="label font-semibold">
                        Description
                    </label>
                    <textarea
                        className="textarea textarea-bordered w-full"
                        placeholder="Describe your course"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="label font-semibold">
                        Category
                    </label>
                    <input
                        type="text"
                        className="input input-bordered w-full"
                        placeholder="e.g. Web Development"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="label font-semibold">
                        Price (BDT)
                    </label>
                    <input
                        type="number"
                        min="0"
                        className="input input-bordered w-full"
                        placeholder="Enter course price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="label font-semibold">
                        Course Document
                    </label>
                    <textarea
                        className="textarea textarea-bordered w-full min-h-80"
                        placeholder="Write or paste your entire course content here..."
                        value={document}
                        onChange={(e) => setDocument(e.target.value)}
                        required
                    />

                    <p className="text-sm text-gray-500 mt-2">
                        Your content will automatically be divided into
                        approximately 500-word pages.
                    </p>

                    <p className="text-sm font-semibold mt-1">
                        Estimated pages: {pageCount}
                    </p>
                </div>

                {message && (
                    <p className="text-center font-medium">
                        {message}
                    </p>
                )}

                <button
                    type="submit"
                    className="btn btn-primary w-full"
                    disabled={loading}
                >
                    {loading ? 'Uploading...' : 'Upload Course'}
                </button>

            </form>
        </div>
    );
};

export default Upload;
