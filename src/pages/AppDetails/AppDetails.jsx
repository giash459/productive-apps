import React, { useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import downloadImage from '../../assets/icon-downloads.png';
import ratingImage from '../../assets/icon-ratings.png';
import reviewImage from '../../assets/icon-review.png';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { toast, ToastContainer } from 'react-toastify';

const AppDetails = () => {
    const data = useLoaderData()
    // console.log(data);
    const { id } = useParams();
    // console.log(typeof id);
    const appId = parseInt(id);
    // console.log(typeof appId);
    const singleApp = data.find(app => app.id === appId);
    // console.log(singleApp);
    const { image, title, companyName, reviews, description, downloads, ratingAvg, size, ratings } = singleApp;

    const colors = ['#FF4D4D', '#FF9933', '#FFD633', '#33CC33', '#3399FF'];

    const [isInstalled, setIsInstalled] = useState(false);

    const handleInstall = () => {
        setIsInstalled(true);
        toast.success(`${title} installed successfully!`);
    };

    return (
        <div className='bg-gray-100 py-10'>
            <div className='w-[90%] mx-auto'>
                <div className='flex gap-5 flex-col md:flex-row mb-10'>
                    <div>
                        <img className='h-76' src={image} alt="" />
                    </div>
                    <div>
                        <h2 className='text-2xl font-bold mb-3'>{title}</h2>
                        <p className='text-lg font-medium mb-10'>Developed by <span className='text-purple-600'>{companyName}</span></p>
                        <div className='border-b border-gray-300'></div>
                        <div className='grid grid-cols-3 gap-1 mt-5'>
                            <div>
                                <img src={downloadImage} alt="" />
                                <h4>Download</h4>
                                <h2 className='text-4xl font-bold'>{downloads}M</h2>
                            </div>
                            <div>
                                <img src={ratingImage} alt="" />
                                <h4>Average Ratings</h4>
                                <h2 className='text-4xl font-bold'>{ratingAvg}</h2>
                            </div>
                            <div>
                                <img src={reviewImage} alt="" />
                                <h4>Total Reviews</h4>
                                <h2 className='text-4xl font-bold'>{reviews}K</h2>
                            </div>
                        </div>
                        <div>
                            
                            <ToastContainer />

                            <button
                                onClick={handleInstall}
                                className={`text-lg font-semibold py-2 px-4 rounded-lg mt-5 ${isInstalled ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#00D390] text-white'}`}
                                disabled={isInstalled}
                            >
                                {isInstalled ? "Installed" : `Install Now (${size}MB)`}
                            </button>
                        </div>
                    </div>
                </div>
                <div className='border-b border-gray-300'></div>
                <div className=''>
                    <h3 className='text-xl font-bold my-5'>Ratings</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={[...ratings].reverse()}
                            layout="vertical"
                            margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis
                                dataKey="name"
                                type="category"
                                tick={{ fontWeight: '600' }}
                            />
                            <Tooltip />
                            <Bar dataKey="count" radius={[0, 5, 5, 0]}>
                                {[...ratings].reverse().map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>

                </div>
                <div className='border-b border-gray-300'></div>
                <div>
                    <h3 className='text-xl font-bold my-5'>Description</h3>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;