const form = document.querySelector('#searchForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = form.elements.query.value;

    retrieveTitle(id);
    form.elements.query.value = '';
})

const retrieveTitle = async (id) => {
    try {
        const config = { params: { q: id } };
        const req = await axios.get('https://api.tvmaze.com/search/shows', config);
        console.log(req.data);
        makeImages(req.data);
    } catch (error) {
        console.log('COULD NOT GET REQUEST. ', error);
    }
}

function makeImages(shows){
    for (let result of shows){
        if(result.show.image){
        const img = document.createElement('img');
        img.src = result.show.image.medium;
        document.body.append(img);
        }
    }
}