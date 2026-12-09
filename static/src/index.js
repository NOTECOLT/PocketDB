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
        onPkmnClick(species_id, form_id) {
            window.location.href = `/pkmn.html?species_id=${species_id}&form_id=${form_id}`;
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