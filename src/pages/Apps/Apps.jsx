import React, { Suspense, useState, useEffect } from 'react';
import { CiSearch } from 'react-icons/ci';
import { useLoaderData } from 'react-router';
import SingleApp from '../SingleApp/SingleApp';

const Apps = () => {
    const data = useLoaderData();
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState(data);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);

        const timer = setTimeout(() => {
            const result = data.filter(app =>
                app.title.toLowerCase().startsWith(searchTerm.toLowerCase())
            );
            setFilteredData(result);
            setLoading(false);
        }, 600);

        return () => clearTimeout(timer);
    }, [searchTerm, data]);

    const handleReset = () => {
        setSearchTerm('');
        setFilteredData(data);
    };

    return (
        <div className='bg-gray-100 py-10'>
            <div className='w-[90%] mx-auto'>
                <h2 className='text-2xl font-bold my-5 text-center'>Our All Applications</h2>
                <p className='text-center mb-4'>
                    Explore All Apps on the Market developed by us. We code for Millions
                </p>

                <div className='flex flex-col md:flex-row justify-between items-center gap-3 my-5'>
                    <h3 className='text-xl font-semibold'>
                        ({filteredData.length}) Apps Found
                    </h3>
                    <div className='flex items-center gap-1 border-2 border-gray-300 py-2 px-4 rounded-lg'>
                        <CiSearch className='text-gray-500' />
                        <input
                            value={searchTerm}
                            type='search'
                            placeholder='Search Apps...'
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className='outline-none bg-transparent'
                        />
                    </div>
                </div>

                <Suspense fallback={<span className='loading loading-spinner text-primary'></span>}>
                    {loading ? (
                        <div className='flex justify-center my-20'>
                            <span className='loading loading-spinner text-primary w-16 h-16'></span>
                        </div>
                    ) : filteredData.length > 0 ? (
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                            {filteredData.map((singleTrend) => (
                                <SingleApp key={singleTrend.id} singleTrend={singleTrend} />
                            ))}
                        </div>
                    ) : (
                        <div className='text-center my-20'>
                            <h3 className='text-4xl font-bold text-gray-600 mb-4'>
                                No Apps Found
                            </h3>
                            <button
                                onClick={handleReset}
                                className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-lg hover:bg-[#632EE3] transition-all'
                            >
                                Show All Apps
                            </button>
                        </div>
                    )}
                </Suspense>
            </div>
        </div>
    );
};

export default Apps;
