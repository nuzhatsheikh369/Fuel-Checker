function calculateMileage() {
    const km = document.getElementById('distance').value;
    const liters = document.getElementById('fuel').value;
    const resultBox = document.getElementById('result-box');
    const averageVal = document.getElementById('average-val');
    const statusMsg = document.getElementById('status-msg');

    if (km > 0 && liters > 0) {
        const avg = (km / liters).toFixed(2);
        
        // Show the result box
        resultBox.style.display = "block";
        
        // Count up animation effect
        averageVal.innerText = avg;

        // Status Message based on average
        if (avg >= 40) {
            statusMsg.innerText = "Wow! Excellent Efficiency! 🚀";
            statusMsg.style.color = "#00ffcc";
        } else if (avg >= 15) {
            statusMsg.innerText = "Good performance. Keep it up! ✅";
            statusMsg.style.color = "#ffffff";
        } else {
            statusMsg.innerText = "Low efficiency. Needs maintenance? ⚠️";
            statusMsg.style.color = "#ff6b6b";
        }
    } else {
        alert("Please enter valid numbers to calculate!");
    }
}