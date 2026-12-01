const quotes = [
  "Success is not final, failure is not fatal: It is the courage to continue that counts.» — Winston Churchill",
  "Always forgive your enemies. Nothing annoys them more.» — Oscar Wilde",
  "Simplicity is the ultimate sophistication. — Leonardo da Vinci",
];
const quoteElement = document.querySelector("#quote");
const generateBtn = document.querySelector("#generate-quote");

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote;
}

generateBtn.addEventListener("click", generateRandomQuote);

// generateRandomQuote();
