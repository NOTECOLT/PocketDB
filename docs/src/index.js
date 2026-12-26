import { getDatabase, query } from "./db.js";
import { queryForms } from "./queries.js";
import { cleanPokemonData } from "./utils.js";
import "./components/type-chip.js";
import "./components/pkmn-grid-browser.js";

new Vue({
    el: '#vue-app',
    data: {
        pkmn: []
    },
    mounted() {
        let db = getDatabase();
        db.then(db => {
            // load all pokemon
            this.pkmn = query(db, queryForms());
            
            this.pkmn.forEach(pkmn => {
                cleanPokemonData(pkmn);
            });
        });
    },
});