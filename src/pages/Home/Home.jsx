import React from 'react';
import Banner from '../../components/Banner/Banner';
import Trending from '../Trending/Trending';
import { useLoaderData } from 'react-router';
import { ToastContainer } from 'react-toastify';

const Home = () => {
    const data = useLoaderData();
    return (
        <div className='bg-gray-100 py-10'>
            <Banner></Banner>
            <Trending data={data}></Trending>
            <ToastContainer />
        </div>
    );
};

export default Home;