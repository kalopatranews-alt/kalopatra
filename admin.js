document.getElementById('news-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const newPost = {
        title: document.getElementById('title').value,
        image: document.getElementById('image-url').value,
        content: document.getElementById('content').value
    };

    // Browser ko memory (LocalStorage) ma save garne
    let newsList = JSON.parse(localStorage.getItem('kaloPatraNews')) || [];
    newsList.push(newPost);
    localStorage.setItem('kaloPatraNews', JSON.stringify(newsList));

    alert("Samachar safalpurwak thapiyo!");
    window.location.href = "index.html"; // News thapepachi home page jane
});