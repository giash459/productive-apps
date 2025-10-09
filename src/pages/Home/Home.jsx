import React from 'react';
import Banner from '../../components/Banner/Banner';
import Trending from '../Trending/Trending';
import { useLoaderData } from 'react-router';

const Home = () => {
    const data = useLoaderData();
    return (
        <div className='bg-gray-100 py-10'>
            <Banner></Banner>
            <Trending data={data}></Trending>
        </div>
    );
};

export default Home;