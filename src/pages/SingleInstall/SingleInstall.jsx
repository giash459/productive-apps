// import React from 'react';
// import downloadImage from '../../assets/icon-downloads.png';
// import ratingImage from '../../assets/icon-ratings.png';



// const SingleInstall = ({ singleInstall, onUninstall }) => {
//     const { id, image, title, downloads, ratingAvg, size } = singleInstall;

//     const handleUninstall = () => {
//         if (confirm(`Are you sure you want to uninstall ${title}?`)) {
//             onUninstall(id);
//         }
//     };

//     return (
//         <div className="flex justify-between items-center bg-white rounded-lg p-4 mb-4 shadow">
//             <div className="flex gap-6 items-center">
//                 <img className="w-20 rounded-md" src={image} alt={title} />
//                 <div>
//                     <h3 className="text-lg font-semibold mb-2">{title}</h3>
//                     <div className='grid grid-cols-3 my-5 md:my-0'>
//                         <div className='flex items-center gap-2'>
//                             <img className='w-6 h-6' src={downloadImage} alt="downloads" />
//                             <p className='text-green-700 text-xl'>{downloads}M</p>
//                         </div>
//                         <div className='flex items-center gap-2'>
//                             <img className='w-6 h-6' src={ratingImage} alt="downloads" />
//                             <p className='text-orange-500 text-xl'>{ratingAvg}</p>
//                         </div>
//                         <p className='text-xl text-gray-500'>{size} MB</p>
//                     </div>
//                 </div>
//             </div>
//             <button
//                 onClick={handleUninstall}
//                 className="bg-[#00D390] hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200"
//             >
//                 Uninstall
//             </button>
//         </div>
//     );
// };

// export default SingleInstall;


import React from "react";
import { toast, ToastContainer } from "react-toastify";
import downloadImage from "../../assets/icon-downloads.png";
import ratingImage from "../../assets/icon-ratings.png";

const SingleInstall = ({ singleInstall, onUninstall }) => {
    const { id, image, title, downloads, ratingAvg, size } = singleInstall;

    const handleUninstall = () => {
        if (window.confirm(`Are you sure you want to uninstall ${title}?`)) {
            onUninstall(id);
            toast.success(`${title} uninstalled successfully!`);
        }
    };

    return (
        <div className="flex justify-between items-center bg-white rounded-lg p-4 mb-4 shadow">
            <div className="flex gap-6 items-center">
                <img className="w-20 rounded-md" src={image} alt={title} />
                <div>
                    <h3 className="text-lg font-semibold mb-2">{title}</h3>
                    <div className="grid grid-cols-3 my-5 md:my-0">
                        <div className="flex items-center gap-2">
                            <img className="w-6 h-6" src={downloadImage} alt="downloads" />
                            <p className="text-green-700 text-xl">{downloads}M</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <img className="w-6 h-6" src={ratingImage} alt="ratings" />
                            <p className="text-orange-500 text-xl">{ratingAvg}</p>
                        </div>
                        <p className="text-xl text-gray-500">{size} MB</p>
                    </div>
                </div>
            </div>
             <ToastContainer />
            <button
                onClick={handleUninstall}
                className="bg-[#00D390] hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200"
            >
                Uninstall
            </button>
        </div>
    );
};

export default SingleInstall;




