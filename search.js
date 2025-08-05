import DataProvider from "./dataProvider.js";
import Renderer from "./renderer.js";
import API_KEY from "./apiKey.js";

async function search() {
    let query = document.getElementById('search-input').value;
    const BASE_URL = `https://financialmodelingprep.com//api/v3/search?query=${query}&limit=10&exchange=NASDAQ&apikey=`;
    let results = await DataProvider.fetchSearchResults(BASE_URL + API_KEY);
    Renderer.renderSearch(results);
}

document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('search-button');
    searchButton.addEventListener('click', search);
})

