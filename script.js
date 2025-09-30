// A variable to track the current theme state
let isDarkMode = false;

function runEstimator() {
    const studentId = prompt("Please enter your Student ID for personalization:");
    const days = Number(prompt("How many days per week do you come to campus? (e.g., 3)"));
    const costPerTrip = Number(prompt("Average transport cost per trip in KSh? (e.g., 120 for Thika Rd commute)"));
    const snacksPerDay = Number(prompt("How many snacks per day? (e.g., 2)"));
    const snackPrice = Number(prompt("Average price per snack in KSh? (e.g., 80)"));

    // --- (The rest of the runEstimator function remains the same) ---
    const transportWeekly = days * costPerTrip * 2; // To and from campus
    const snacksWeekly = days * snacksPerDay * snackPrice;
    const totalWeekly = transportWeekly + snacksWeekly;
    const save10 = totalWeekly * 0.10;
    const totalWithSavings = totalWeekly - save10;

    console.log({
        studentId: studentId,
        days: days,
        costPerTrip: costPerTrip,
        snacksPerDay: snacksPerDay,
        snackPrice: snackPrice,
        transportWeekly: transportWeekly,
        snacksWeekly: snacksWeekly,
        totalWeekly: totalWeekly,
        totalWithSavings: totalWithSavings
    });

    const summary = `
Generated for: ${studentId || 'N/A'}

Weekly Transport: KSh ${transportWeekly}
Weekly Snacks:    KSh ${snacksWeekly}
-------------------------------
Weekly Total:     KSh ${totalWeekly}

Tip: Save KSh ${save10.toFixed(2)} (10%) by carpooling once a week or packing a snack from home!
Your new total could be: KSh ${Math.round(totalWithSavings)}
    `;

    document.getElementById("summary").innerText = summary;
    alert("Check your summary on the page. All details logged to the console for debugging.");
}


/**
 * Toggles the color theme of the page between light and dark mode.
 * This updated function explicitly targets all necessary elements to ensure a consistent theme switch.
 */
function toggleTheme() {
    isDarkMode = !isDarkMode; // Flip the theme state

    const body = document.body;
    const summary = document.getElementById('summary');
    const buttons = document.querySelectorAll('button');

    if (isDarkMode) {
        // Set styles for Dark Mode
        body.style.backgroundColor = 'var(--background-dark)';
        body.style.color = 'var(--text-dark)';
        summary.style.backgroundColor = 'var(--pre-dark)';
        summary.style.color = 'var(--text-dark)';
        buttons.forEach(button => button.style.color = 'var(--text-dark)');
    } else {
        // Set styles for Light Mode
        body.style.backgroundColor = 'var(--background-light)';
        body.style.color = 'var(--text-light)';
        summary.style.backgroundColor = 'var(--pre-light)';
        summary.style.color = 'var(--text-light)';
        buttons.forEach(button => button.style.color = 'var(--text-light)');
    }

    console.log("Theme toggled. Dark mode is now:", isDarkMode);
}