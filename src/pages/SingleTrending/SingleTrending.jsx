import React from 'react';
import downloadImage from '../../assets/icon-downloads.png'
import ratingImage from '../../assets/icon-ratings.png'

const SingleTrending = ({ singleTrend }) => {
    // console.log(singleTrend);
    const { title, image, ratingAvg, downloads } = singleTrend
    return (
        <div className="card bg-base-100 shadow-sm">
            <figure className="px-10 pt-10">
                <img
                    src={image}
                    alt="Shoes"
                    className="rounded-xl h-60 w-52" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <div className="flex justify-between">
                    <button className="btn text-green-500">
                        <img className='w-5' src={downloadImage} alt="" />
                        <span>{downloads}M</span>
                    </button>
                    <button className="btn text-orange-400">
                        <img className='w-5' src={ratingImage} alt="" />
                        <span>{ratingAvg}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SingleTrending;