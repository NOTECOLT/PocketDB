new Vue({
    el: '#vue-app',
    data: {
        pkmn: [],
        filterPkmnTerm: ''
    },
    mounted() {
        axios.get('/all').then(response => {
            this.pkmn = response.data;
        });
    },
    methods: {
        onPkmnClick(set_id, set_number) {
            // window.location.href = `/card.html?set_id=${set_id}&set_number=${set_number}`;
        }
    },
    computed: {
        filterPkmn() {
            const regex = new RegExp(this.filterPkmnTerm, 'i');
            const filteredPkmn = this.pkmn.filter(pkmn => {
                return regex.test(pkmn.name);
            })

            return filteredPkmn;
        }
    }
});