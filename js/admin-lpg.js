// Admin LPG Stock Controls
let lpgStock = 5;

const stockCount = document.querySelector("#stock-count")
const addBtn = document.querySelector("#add-btn")
const removeBtn = document.querySelector("#remove-btn")

addBtn.addEventListener("click", () => {
    lpgStock += 1
    stockCount.textContent = lpgStock
});

removeBtn.addEventListener("click", () => {
    if (lpgStock > 0) {
        lpgStock -= 1
        stockCount.textContent = lpgStock
    }
});

// 

