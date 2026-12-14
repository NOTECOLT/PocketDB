import { getDatabase, query } from "./db.js";
import { QUERY_THUMBNAILS } from "./queries.js";

new Vue({
    el: '#vue-app',
    data: {
        pkmn: [],
        searchPkmnTerm: '',
        showAltForms: true
    },
    mounted() {
        let db = getDatabase();
        db.then(db => {
            // load all pokemon
            this.pkmn = query(db, QUERY_THUMBNAILS);
            
            // fix img url to proper path
            this.pkmn.forEach(pkmn => {
                pkmn.img_url = `./assets/img/pkmn/${pkmn.img_url}`;
            });

            console.log(`Loaded ${this.pkmn.length} pokemon.`);
        });
    },
    methods: {
        onPkmnClick(species_id, form_id) {
            window.location.href = `./pkmn.html?species_id=${species_id}&form_id=${form_id}`;
        }
    },
    computed: {
        pkmnList() {
            const regex = new RegExp(this.searchPkmnTerm, 'i');
            let pkmnList = this.pkmn;

            // remove all alt forms
            if (!this.showAltForms) {
                const uniqueSpecies = new Set();
                pkmnList = pkmnList.filter(form => {
                    if (uniqueSpecies.has(form.species_id)) {
                        return false;
                    }

                    uniqueSpecies.add(form.species_id);
                    return true;
                })
            }

            // apply search
            pkmnList = pkmnList.filter(pkmn => {
                return regex.test(pkmn.name);
            })
            
            return pkmnList;
        }
    }
});