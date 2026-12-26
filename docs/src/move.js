import { getDatabase, query } from "./db.js";
import { QUERY_MOVE, FORM_FILTERS, queryForms } from "./queries.js";
import { cleanPokemonData } from "./utils.js";
import "./components/type-chip.js";
import "./components/filter-chip.js";
import "./components/category-chip.js";
import "./components/pkmn-grid-browser.js";
import "./components/form/dropdown-control.js";
import "./components/form/filter-dropdown-control.js";
import "./components/form/range-control.js";
import "./components/form/toggle-control.js"
import "./components/list/move-item.js";

new Vue({
    el: '#vue-app',
    data: {
        // Loaded from the URL
        moveId: -1,
        move: null,
        pkmn: [],

        isDoneLoading: false,
    },
    mounted() {
        const urlParams = new URLSearchParams(window.location.search)
        this.moveId = urlParams.get('move_id');

        // if move is invalid
        if (this.moveId == null) {
            window.location.href = './index.html';
            return;
        }

        // Loads data
        let db = getDatabase();
        
        db.then(db => {
            this.move = query(db, QUERY_MOVE, [this.moveId])[0];
            this.pkmn = query(db, queryForms(FORM_FILTERS.MOVE), [this.moveId]);

            this.pkmn.forEach(form => {
                cleanPokemonData(form);
            });

            this.isDoneLoading = true;  
        });
    },
    methods: {

    },
    computed: {

    }
});