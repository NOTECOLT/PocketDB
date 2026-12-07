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
        onPkmnClick(id) {
            window.location.href = `/pkmn.html?id=${id}`;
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