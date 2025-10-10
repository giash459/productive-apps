const getStoredApp = () => {
    const storedAppSTR = localStorage.getItem("installList");
    if (storedAppSTR) {
        try {
            return JSON.parse(storedAppSTR);
        } catch {
            return [];
        }
    } else {
        return [];
    }
};


const addToStoredDB = (id) => {
    const storedAppData = getStoredApp();
    const parsedId = parseInt(id);

    if (!storedAppData.includes(parsedId)) {
        storedAppData.push(parsedId);
        localStorage.setItem("installList", JSON.stringify(storedAppData));
    }
};


const removeFromStoredDB = (id) => {
    const storedAppData = getStoredApp();
    const parsedId = parseInt(id);

    const updatedList = storedAppData.filter(appId => appId !== parsedId);

    localStorage.setItem("installList", JSON.stringify(updatedList));
};

export { addToStoredDB, getStoredApp, removeFromStoredDB };

