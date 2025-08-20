function convertCurrency() {
    let amount = parseFloat(document.getElementById("amount").value);
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    if (isNaN(amount) || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    let rates = {
        "USD": 1,
        "EUR": 0.92,
        "GBP": 0.78,
        "INR": 83.5
    };

    let convertedAmount = (amount / rates[from]) * rates[to];
    document.getElementById("result").innerText = `Converted Amount: ${convertedAmount.toFixed(2)} ${to}`;
}
