import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import downloadImage from '../../assets/icon-downloads.png';
import ratingImage from '../../assets/icon-ratings.png';
import reviewImage from '../../assets/icon-review.png';
import notFoundImage from '../../assets/App-Error.png';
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
import 'react-toastify/dist/ReactToastify.css';
import { addToStoredDB, getStoredApp } from '../utility/addToDB';

const AppDetails = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const appId = parseInt(id);

    if (isNaN(appId) || !data.find(app => app.id === appId)) {
        return (
            <div className="bg-gray-100 py-10">
                <div className="w-[90%] mx-auto text-center">
                    <div className='flex justify-center'>
                        <img src={notFoundImage} alt="Not Found" />
                    </div>
                    <h2 className="text-3xl font-bold mt-5">OPPS!! APP NOT FOUND</h2>
                    <h5 className='my-5'>
                        The App you are requesting is not found in our system. Please try another app.
                    </h5>
                    <button
                        onClick={() => window.history.back()}
                        className='text-xl text-white font-medium bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-2 px-4 mt-4 mb-10 rounded-lg'
                    >
                        Go Back!
                    </button>
                </div>
            </div>
        );
    }

    const singleApp = data.find(app => app.id === appId);
    const { image, title, companyName, reviews, description, downloads, ratingAvg, size, ratings } = singleApp;

    const colors = ['#FF4D4D', '#FF9933', '#FFD633', '#33CC33', '#3399FF'];
    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        const installedApps = getStoredApp();
        if (installedApps.includes(appId)) {
            setIsInstalled(true);
        }
    }, [appId]);

    const handleInstall = () => {
        setIsInstalled(true);
        toast.success(`${title} installed successfully!`);
        addToStoredDB(appId);
    };

    return (
        <div className="bg-gray-100 py-10">
            <div className="w-[90%] mx-auto">
                <div className="flex gap-5 flex-col md:flex-row mb-10">
                    <div>
                        <img className="h-76 rounded-xl shadow-md" src={image} alt={title} />
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold mb-3">{title}</h2>
                        <p className="text-lg font-medium mb-10">
                            Developed by <span className="text-purple-600">{companyName}</span>
                        </p>

                        <div className="border-b border-gray-300"></div>

                        <div className="grid grid-cols-3 gap-1 mt-5 text-center">
                            <div>
                                <img src={downloadImage} alt="downloads" className="mx-auto mb-2" />
                                <h4>Downloads</h4>
                                <h2 className="text-4xl font-bold">{downloads}M</h2>
                            </div>
                            <div>
                                <img src={ratingImage} alt="ratings" className="mx-auto mb-2" />
                                <h4>Average Ratings</h4>
                                <h2 className="text-4xl font-bold">{ratingAvg}</h2>
                            </div>
                            <div>
                                <img src={reviewImage} alt="reviews" className="mx-auto mb-2" />
                                <h4>Total Reviews</h4>
                                <h2 className="text-4xl font-bold">{reviews}K</h2>
                            </div>
                        </div>

                        <div>
                            <ToastContainer />
                            <button
                                onClick={handleInstall}
                                disabled={isInstalled}
                                className={`text-lg font-semibold py-2 px-4 rounded-lg mt-5 transition-all duration-300 
                                    ${isInstalled
                                        ? 'bg-gray-400 text-white cursor-not-allowed'
                                        : 'bg-[#00D390] hover:bg-[#00b67a] text-white shadow-md'
                                    }`}
                            >
                                {isInstalled ? 'Installed' : `Install Now (${size}MB)`}
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-b border-gray-300"></div>

                <div>
                    <h3 className="text-xl font-bold my-5">Ratings</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={[...ratings].reverse()}
                            layout="vertical"
                            margin={{ top: 10, right: 30, left: 30, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="name" type="category" tick={{ fontWeight: '600' }} />
                            <Tooltip />
                            <Bar dataKey="count" radius={[0, 5, 5, 0]}>
                                {[...ratings].reverse().map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="border-b border-gray-300"></div>

                {/* Description */}
                <div>
                    <h3 className="text-xl font-bold my-5">Description</h3>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;
