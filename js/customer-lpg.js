// Disabling Buttons and Enforcing Rules (Customer Booking Flow)
let lpgStock = 5
let hasBooked = false;

const stockCount = document.querySelector("#stock-count");
const bookingStatus = document.querySelector("#booking-status");
const bookBtn = document.querySelector("#book-btn");
const cancelBtn = document.querySelector("#cancel-btn");

bookBtn.addEventListener("click", () => {
    if (lpgStock > 0 && !hasBooked) {
        lpgStock -= 1
        stockCount.textContent = lpgStock
        bookingStatus.textContent = "Booked 1 LPG! (Limit: 1 per session)"
        bookBtn.disabled = true
        cancelBtn.disabled = false
        hasBooked = true;
    }
});

cancelBtn.addEventListener("click", () => {
    if (hasBooked) {
        lpgStock += 1
        stockCount.textContent = lpgStock
        bookingStatus.textContent = "Booking cancelled, you can book again."
        bookBtn.disabled = false
        cancelBtn.disabled = true
        hasBooked = false;
    }
});