function init() {
    axios.get("/cards").then(response => {
        console.log(response);
    })
}

addEventListener('DOMContentLoaded', init);