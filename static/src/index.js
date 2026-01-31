new Vue({
    el: '#vue-app',
    data: {
        cards: [],
        filterCardsTerm: ''
    },
    mounted() {
        axios.get('/cards').then(response => {
            this.cards = response.data;
        });
    },
    methods: {
        onCardClick(set_id, set_number) {
            window.location.href = `/card.html?set_id=${set_id}&set_number=${set_number}`;
        }
    },
    computed: {
        filterCards() {
            const regex = new RegExp(this.filterCardsTerm, 'i');
            const filteredCards = this.cards.filter(card => {
                return regex.test(card.name);
            })

            return filteredCards;
        }
    }
});