new Vue({
    el: '#vue-app',
    data: {
        cards: null
    },
    mounted() {
        axios.get('/cards').then(response => {
            this.cards = response.data;
            console.log(this.cards);
        });
    }
});