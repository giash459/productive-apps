import React from 'react';
import logoPng from '../../assets/logo.png';
import { FaFacebook } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    return (
        <div className='bg-[#000000] text-white'>
            <div className='w-[90%] mx-auto py-10'>
                <div className='flex justify-between items-center border-b'>
                    <div className={`flex items-center pb-10`}>
                        <img className='w-4 h-4 lg:h-10 lg:w-10' src={logoPng} alt="" />
                        <p className="lg:text-2xl lg:font-semibold lg:ml-3">HERO.IO</p>
                    </div>
                    <div>
                        <div className='mr-10 lg:mr-20'>
                            <h1 className='text-xl font-semibold mb-8'>Social Links</h1>
                            <div className='flex gap-2'>
                                <FaXTwitter className='lg:w-6 lg:h-6'/>
                                <FaLinkedinIn className='lg:w-6 lg:h-6 lg:mx-3' />
                                <FaFacebook className='lg:w-6 lg:h-6' />
                            </div>
                        </div>
                    </div>
                </div>
                <h4 className='text-center mt-8'>Copyright © 2025 - All right reserved</h4>
            </div>
        </div>
    );
};

export default Footer;