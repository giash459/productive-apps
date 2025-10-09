import React from 'react';
import { Link } from 'react-router';
import playStoreImage from '../../assets/play-store.png';
import appImage from '../../assets/app.png';
import heroImage from '../../assets/hero.png';

const Banner = () => {
    return (
        <div>
            <div className='w-[90%] mx-auto'>
                <h1 className='text-center text-5xl font-bold'>We Build <br /> <span className='text-purple-600'>Productive</span> Apps</h1>
                <p className='text-center my-5'>At HERO.IO, we craft innovative apps designed to <br /> make everyday life simpler, smarter, and more <br /> exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='flex justify-center gap-3'>
                    <Link to="https://play.google.com/store/apps/" className='border-2 border-gray-300 py-2 px-3 flex justify-center items-center gap-2'>
                        <img src={playStoreImage} alt="" />
                        <span>Google PLay</span>
                    </Link>
                    <Link to="https://www.apple.com/app-store/" className='border-2 border-gray-300 py-2 px-3 flex justify-center items-center gap-2'>
                        <img src={appImage} alt="" />
                        <span>App Store</span>
                    </Link>
                </div>
                <div className='flex justify-center'>
                    <img className='mt-10' src={heroImage} alt="" />
                </div>
            </div>
            <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>
                <div className='w-[90%] mx-auto text-center text-white py-10'>
                    <h3 className='text-2xl font-bold'>Trusted by Millions, Built for You</h3>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mt-5'>
                        <div>
                            <p>Total Downloads</p>
                            <h2 className='text-3xl font-bold'>29.6M</h2>
                            <p>21% more than last month</p>
                        </div>
                        <div>
                            <p>Total Reviews</p>
                            <h2 className='text-3xl font-bold'>906K</h2>
                            <p>46% more than last month</p>
                        </div>
                        <div>
                            <p>Active Apps</p>
                            <h2 className='text-3xl font-bold'>132+</h2>
                            <p>31 more will Launch</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;