



import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredApp, removeFromStoredDB } from "../utility/addToDB";
import SingleInstall from "../SingleInstall/SingleInstall";

const Installation = () => {
    const allApps = useLoaderData();
    const [installList, setInstallList] = useState([]);
    const [sort, setSort] = useState("")


    useEffect(() => {
        const storedIDs = getStoredApp(); 
        const installed = allApps.filter(app =>
            storedIDs.includes(parseInt(app.id))
        );
        setInstallList(installed);
    }, [allApps]);

    const handleUninstall = (id) => {
        removeFromStoredDB(id); 
        setInstallList(prev => prev.filter(app => app.id !== id)); 
    };

     const handleSort = (type) => {
        setSort(type);
        if (type === "HighLow") {
            const sortedByHighLow = [...installList].sort((a, b) => b.downloads - a.downloads);
            setInstallList(sortedByHighLow);
        }
        if (type === "LowHigh") {
            const sortedByLowHigh = [...installList].sort((a, b) => a.downloads - b.downloads);
            setInstallList(sortedByLowHigh)
        }
    }

    return (
        <div className="bg-gray-100 py-10 min-h-screen">
            <div className="w-[90%] mx-auto flex flex-col">
                <h2 className='text-3xl font-bold text-center'>Your Installed Apps</h2>
                  <p className='text-center my-5'>Explore All Trending Apps on the Market developed by us</p>
                  <div className='flex justify-between items-center mb-5'>
                    <h3 className='text-xl font-bold'>(<span>{installList.length}</span>)Apps Found</h3>
                    <details className="dropdown">
                        <summary className="btn m-1 text-gray-600">Sort By Size : {sort ? sort : ""}</summary>
                        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                            <li><a onClick={() => handleSort("LowHigh")}>Low-High</a></li>
                            <li><a onClick={() => handleSort("HighLow")}>High-Low</a></li>
                        </ul>
                    </details>
                </div>
                {installList.length > 0 ? (
                    installList.map(app => (
                        <SingleInstall
                            key={app.id}
                            singleInstall={app}
                            onUninstall={handleUninstall}
                        />
                    ))
                ) : (
                    <p className="text-center text-gray-600 text-lg mt-10">
                        No installed apps found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Installation;
