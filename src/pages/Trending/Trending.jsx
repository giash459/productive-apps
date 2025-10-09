import React, { Suspense } from 'react';
import SingleTrending from '../SingleTrending/SingleTrending';
import { Link } from 'react-router';

const Trending = ({ data }) => {
    // console.log(data);
    return (
        <div className='w-[90%] mx-auto text-center'>
            <h2 className='text-2xl font-bold mt-8'>Trending Apps</h2>
            <p className='my-5'>Explore All Trending Apps on the Market developed by us</p>
            {
                <Suspense fallback={<span>loading......</span>}>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2'>
                        {
                            data.map((singleTrend) => <SingleTrending key={singleTrend.id} singleTrend={singleTrend}></SingleTrending>)
                        }
                    </div>
                </Suspense>
            }
            <div className='flex justify-center'>
                <Link to="/apps">
                    <p className='text-xl text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-3 px-8 w-40 my-5 rounded-lg'>Show All</p>
                </Link>
            </div>
        </div>
    );
};

export default Trending;