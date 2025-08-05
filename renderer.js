class Renderer{
    static renderSearch(results){
        const resultDiv = document.createElement('div');
        resultDiv.className ='result-container';
        results.forEach(element => {
            const result = document.createElement('a');
            result.textContent = `${element.name} (${element.symbol})`;
            resultDiv.appendChild(result);
        });
        const searchDiv = document.getElementById('search-container');
        searchDiv.appendChild(resultDiv);
    }
}

export default Renderer