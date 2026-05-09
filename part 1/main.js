/*
// specify a url, in this case our web server


fetch(url)
   .then(res => res.json()) .then(data => {  
   // do something with data

})
.catch(err => {
    // error catching
console.log(err) }) 

https://www.nytimes.com/trending/
*/

const API_KEY = 'DkjrLG64ZtKL2Tz63sRyJVrZeIj3nUDyR91z2PDrAXi7qGBP';

function updateArticles(){ 
    const type = document.querySelector('input[name="sort"]:checked').value;
    const period = document.querySelector('input[name="time"]:checked').value;

    const url = `https://api.nytimes.com/svc/mostpopular/v2/${type}/${period}.json?api-key=${API_KEY}`;

    //console.log("current url: ", url); //test

    fetch(url)
        .then(res => res.json()) .then(data => {  
            displayArticles(data.results);
            //console.log(articles[0]); //test
        })
        .catch(err => console.log(err)); 
}

function displayArticles(articles) {
    const listcontainer = document.getElementById("article-list");
    listcontainer.innerHTML = "";

    var displayed = 0;
    const limit = 5;

    for(var i = 0; i < articles.length && displayed < limit; i++){
        const article = articles[i];
        try{
            const title = article.title;
            const abstract = article.abstract;
            const imageUrl = article.media[0]['media-metadata'][2].url;
            const date = article.published_date;
            const rank = displayed+1;
            
            const markup = `
                <div class="article-item">
                    <div class="article-header">
                        <h3>${rank}) ${title}</h3>
                        <p class="date">${date}</p>
                    </div>
                    <div class="article-body">
                        <img src="${imageUrl}" class="article-image">
                        <p class = "abstract">${abstract}</p>
                    </div>
                </div>
            `;

            document.querySelector(".article-list").insertAdjacentHTML('beforeend', markup);

            displayed++;
        }
        catch(err){
            console.log(`Skipping article ${i+1}`);
        }
    }
}

updateArticles();

document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', updateArticles);
});