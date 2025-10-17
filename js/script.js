// script.js - Handles quote fetching and display logic for the Daily Inspiration app

// Get references to DOM elements where content will be displayed and interacted with
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

let quotes = []; // Array to store quotes loaded from data/quotes.json
let lastQuoteIndex = -1; // Keeps track of the last displayed quote's index to avoid immediate repetition

/**
 * Asynchronously fetches quotes from the local JSON file (data/quotes.json).
 * Populates the 'quotes' array and displays an initial random quote.
 */
async function fetchQuotes() {
    try {
        // Fetch the JSON file using a relative path
        const response = await fetch('data/quotes.json');
        
        // Check if the network request was successful
        if (!response.ok) {
            // If not, throw an error to be caught by the catch block
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse the JSON data from the response
        quotes = await response.json();
        console.log('Quotes loaded successfully:', quotes); // Log for debugging purposes
        
        // Display an initial random quote once data is loaded
        displayRandomQuote(); 
    } catch (error) {
        // Handle any errors during the fetch operation
        console.error('Failed to fetch quotes:', error);
        quoteText.textContent = 'Oops! Failed to load quotes. Please try again later.';
        quoteAuthor.textContent = ''; // Clear author field
        newQuoteBtn.disabled = true; // Disable the button if quotes can't be loaded
        newQuoteBtn.textContent = 'Loading Failed';
    }
}

/**
 * Selects a random quote from the 'quotes' array and displays it on the page.
 * Ensures that the same quote is not displayed twice in a row (if more than one quote exists).
 */
function displayRandomQuote() {
    // Check if quotes have been loaded and if there are any quotes available
    if (quotes.length === 0) {
        quoteText.textContent = 'No quotes available to display.';
        quoteAuthor.textContent = '';
        return;
    }

    let randomIndex;
    // Loop to get a new random index, different from the last one, if there are multiple quotes
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastQuoteIndex && quotes.length > 1); // Only retry if array has >1 item

    // Update the last displayed quote index
    lastQuoteIndex = randomIndex;

    // Get the selected quote object
    const quote = quotes[randomIndex];

    // Update the DOM elements with the new quote and author
    quoteText.textContent = quote.quote;
    quoteAuthor.textContent = `- ${quote.author}`;
}

// Add an event listener to the 'New Quote' button to call displayRandomQuote on click
newQuoteBtn.addEventListener('click', displayRandomQuote);

// Call fetchQuotes when the script loads to initialize the application
// 'defer' attribute on the script tag ensures the DOM is fully parsed before execution.
fetchQuotes();