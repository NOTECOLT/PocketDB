import { getDatabase, query } from "./db.js";
import { QUERY_ABILITY, FORM_FILTERS, queryForms } from "./queries.js";
import { cleanPokemonData } from "./utils.js";
import "./components/type-chip.js";
import "./components/filter-chip.js";
import "./components/category-chip.js";
import "./components/pkmn-grid-browser.js";
import "./components/form/dropdown-control.js";
import "./components/form/filter-dropdown-control.js";
import "./components/form/range-control.js";
import "./components/form/toggle-control.js"
import "./components/list/ability-item.js";

new Vue({
    el: '#vue-app',
    data: {
        // Loaded from the URL
        abilityId: -1,
        ability: null,
        pkmn: [],

        isDoneLoading: false,
    },
    mounted() {
        const urlParams = new URLSearchParams(window.location.search)
        this.abilityId = urlParams.get('ability_id');

        // if ability is invalid
        if (this.abilityId == null) {
            window.location.href = './index.html';
            return;
        }

        // Loads data
        let db = getDatabase();
        
        db.then(db => {
            this.ability = query(db, QUERY_ABILITY, [this.abilityId])[0];
            this.pkmn = query(db, queryForms(FORM_FILTERS.ABILITY), [this.abilityId]);

            this.pkmn.forEach(form => {
                cleanPokemonData(form);
            });

            this.isDoneLoading = true;  
        });
    }
});