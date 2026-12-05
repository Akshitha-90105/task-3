
// =====================================
// NOVAPLANS - PRICING FUNCTIONALITY
// =====================================

const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");
const billingNotes = document.querySelectorAll(".billing-note");

// Switch billing period
function setPeriod(period) {

    // Update prices
    prices.forEach(price => {
        price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
    });

    // Update price labels
    units.forEach(unit => {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    // Update billing information
    billingNotes.forEach(note => {
        note.textContent =
            period === "monthly" ? "Billed monthly" : "Billed annually";
    });

    // Update toggle buttons
    monthlyButton.classList.toggle("active", period === "monthly");
    yearlyButton.classList.toggle("active", period === "yearly");

    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

// Button events
monthlyButton.addEventListener("click", () => {
    setPeriod("monthly");
});

yearlyButton.addEventListener("click", () => {
    setPeriod("yearly");
});

// =====================================
// PLAN SELECTION
// =====================================

document.querySelectorAll(".cta").forEach(button => {

    button.addEventListener("click", () => {

        const plan = button.dataset.plan;

        alert(
            "You selected the " + plan +
            " plan!\n\nThis is a pricing page demo. " +
            "No payment has been made."
        );

    });

});

// Initialize page
setPeriod("monthly");
