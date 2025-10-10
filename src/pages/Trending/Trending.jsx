import React, { useEffect, useState } from 'react';
import { Link, useNavigation } from 'react-router';
import SingleTrending from '../SingleTrending/SingleTrending';

const Trending = ({ data }) => {
    const navigation = useNavigation(); 
    const [pageLoading, setPageLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setPageLoading(false);
        }, 4000); 
        return () => clearTimeout(timer);
    }, []);

    if (pageLoading || navigation.state === 'loading') {
        return (
            <div className='flex justify-center items-center h-[60vh]'>
                <span className='loading loading-spinner text-primary w-16 h-16'></span>
            </div>
        );
    }

    return (
        <div className='w-[90%] mx-auto text-center'>
            <h2 className='text-2xl font-bold mt-8'>Trending Apps</h2>
            <p className='my-5'>Explore All Trending Apps on the Market developed by us</p>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2'>
                {data.map((singleTrend) => (
                    <SingleTrending
                        key={singleTrend.id}
                        singleTrend={singleTrend}
                    />
                ))}
            </div>

            <div className='flex justify-center'>
                <Link to="/apps">
                    <p className='text-xl text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-3 px-8 w-40 my-5 rounded-lg'>
                        Show All
                    </p>
                </Link>
            </div>
        </div>
    );
};

export default Trending;
