import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import errorPage from '../../assets/error-404.png';

const ErrorPage = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='w-[90%] mx-auto flex flex-col items-center'>
                <div className='text-center'>
                    <img src={errorPage} alt="" />
                </div>
                <h2 className='text-3xl font-bold my-3 text-red-600'>Oops, page not found!</h2>
                <h5>The page you are looking for is not available.</h5>
                <button className='text-xl text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-2 px-4 mt-4 mb-10 rounded-lg'>Go Back!</button>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;