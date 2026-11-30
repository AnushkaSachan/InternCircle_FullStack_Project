
// Select billing toggle
const billingToggle = document.getElementById("billingToggle");

// Select all pricing cards
const pricingCards = document.querySelectorAll(".pricing-card");

// Plan prices
const prices = [
    {
        monthly: 499,
        yearly: 4999
    },
    {
        monthly: 999,
        yearly: 9999
    },
    {
        monthly: 1999,
        yearly: 19999
    }
];

// Change prices when toggle is clicked
billingToggle.addEventListener("change", function () {

    pricingCards.forEach((card, index) => {

        const price = card.querySelector("h3");
        const small = price.querySelector("small");

        if (billingToggle.checked) {
            price.firstChild.textContent =
                "₹" + prices[index].yearly;

            small.textContent = "/year";
        } else {
            price.firstChild.textContent =
                "₹" + prices[index].monthly;

            small.textContent = "/month";
        }

    });

});

// Choose plan functionality
pricingCards.forEach((card) => {

    const button = card.querySelector("button");

    button.addEventListener("click", function () {

        const planName = card.querySelector("h2").textContent;

        alert(
            "You selected the " + planName +
            " plan!\n\nThank you for choosing our service."
        );

    });

});
