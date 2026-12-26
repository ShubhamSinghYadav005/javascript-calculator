// Run one part at once to understand better 

// ==========================================
// 1. CALLBACK HELL
// ==========================================

function getData(dataId, getNextData) {
    setTimeout(() => {
        console.log("Data:", dataId);

        if (getNextData) {
            getNextData();
        }
    }, 2000);
}

getData(1, () => {
    getData(2, () => {
        getData(3);
    });
});


// ==========================================
// 2. PROMISE CHAINING
// ==========================================

function getDataPromise(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data:", dataId);
            resolve("Success");
        }, 2000);
    });
}

getDataPromise(1)
    .then((res) => {
        return getDataPromise(2);
    })
    .then((res) => {
        return getDataPromise(3);
    })
    .then((res) => {
        console.log(res);
    });


// ==========================================
// 3. ASYNC / AWAIT
// ==========================================

function getDataAsync(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Data:", dataId);
            resolve("Success");
        }, 2000);
    });
}

async function getAllData() {
    await getDataAsync(1);
    await getDataAsync(2);
    await getDataAsync(3);

    console.log("All data fetched successfully");
}

getAllData();
