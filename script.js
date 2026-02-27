// LocalStorage bata data tanne function
function displayNews() {
    const newsContainer = document.getElementById('news-container');
    const mainHeadline = document.getElementById('main-headline');
    const savedNews = JSON.parse(localStorage.getItem('kaloPatraNews')) || [];

    if (savedNews.length > 0) {
        mainHeadline.innerText = savedNews[savedNews.length - 1].title;
        newsContainer.innerHTML = savedNews.map(post => `
            <div class="news-card">
                <img src="${post.image}" alt="news">
                <div>
                    <h3>${post.title}</h3>
                    <p>${post.content.substring(0, 100)}...</p>
                </div>
            </div>
        `).join('');
    } else {
        mainHeadline.innerText = "Kalo Patra ma Swagat Cha!";
    }
}
displayNews();