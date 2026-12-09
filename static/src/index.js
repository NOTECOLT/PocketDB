new Vue({
    el: '#vue-app',
    data: {
        pkmn: [],
        searchPkmnTerm: '',
        showAltForms: true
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
        searchPkmn() {
            const regex = new RegExp(this.searchPkmnTerm, 'i');
            let searchedPkmn = this.pkmn;

            // remove all alt forms
            if (!this.showAltForms) {
                const uniqueSpecies = new Set();
                searchedPkmn = searchedPkmn.filter(form => {
                    if (uniqueSpecies.has(form.species_id)) {
                        return false;
                    }

                    uniqueSpecies.add(form.species_id);
                    return true;
                })
            }
            searchedPkmn = searchedPkmn.filter(pkmn => {
                return regex.test(pkmn.name);
            })
            
            console.log(searchedPkmn);
            return searchedPkmn;
        }
    }
});