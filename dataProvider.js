class DataProvider{
    static async fetchSearchResults(url){
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("search response not ok");
        }
        const results = response.json();
        return results;
    }
}

export default DataProvider