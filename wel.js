const searchBox = document.getElementById('searchBox');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

async function doSearch() {
    const query = searchBox.value;
    if (query.trim() === "") {
        resultsDiv.innerHTML = "";
        return;
    }

    const response = await fetch('/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
    });

    const results = await response.json();
    resultsDiv.innerHTML = '';

    results.forEach(doc => {
        const div = document.createElement('div');
        div.className = 'result';

        const title = doc.title.replace(new RegExp(query, 'gi'), match => <span class="highlight">${match}</span>);

        div.innerHTML = <h3>${title}</h3><img src="${doc.image}" alt="${doc.title}">;
        resultsDiv.appendChild(div);
    });
}

searchBox.addEventListener('input', doSearch);
searchBtn.addEventListener('click', doSearch);