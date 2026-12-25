import { getDatabase, query } from "./db.js";
import { queryForms } from "./queries.js";
import { cleanPokemonData } from "./utils.js";
import { getTypeObject, getRegulationLabel, TYPES, REGULATIONS } from "./lookups.js";
import "./components/type-chip.js";
import "./components/filter-chip.js";
import "./components/form/dropdown-control.js";
import "./components/form/filter-dropdown-control.js";
import "./components/form/range-control.js";
import "./components/form/toggle-control.js"

// Each move sorting option also holds how each field should be sorted
const SORT_OPTIONS = [
    {id: 0, label: "Dex Number", sortingRule: (a,b) => {
        return a.species_id - b.species_id;
    }},
    {id: 1, label: "Name", sortingRule: (a,b) => {
        return -a.name.localeCompare(b.name);
    }},
]

new Vue({
    el: '#vue-app',
    data: {
        pkmn: [],
        showAltForms: true,

        // Sorting & Filtering Controls for Moves
        searchPkmnTerm: '',
        showGridControls: window.matchMedia('(min-width: 768px)').matches, // automatically show for desktop, hide for mobile
        
        sortOptions: SORT_OPTIONS,
        selSortOption: 0,
        sortPkmnAsc: true,

        appliedTypeFilters: [],
        appliedRegulationFilters: [],
    },
    mounted() {
        let db = getDatabase();
        db.then(db => {
            // load all pokemon
            this.pkmn = query(db, queryForms(true));
            
            this.pkmn.forEach(pkmn => {
                cleanPokemonData(pkmn);
            });
            
            console.log(`Loaded ${this.pkmn.length} pokemon.`);
        });
    },
    methods: {
        onPkmnClick(species_id, form_id) {
            window.location.href = `./pkmn.html?species_id=${species_id}&form_id=${form_id}`;
        },
        /**
         * Wrapper method for getTypeObject to be used in html
         * @param {int} type_id 
         * @returns 
         */
        getTypeObject(type_id) {
            return getTypeObject(type_id);
        },
        /**
         * Wrapper method for getRegulationLabel to be used in html
         * @param {int} regulation_id
         * @returns
         */
        getRegulationLabel(regulation_id) {
            return getRegulationLabel(regulation_id);
        },

        /* Type Filter */
        addTypeFilter(typeId) {
            if (this.appliedTypeFilters.length >= 2) return;
            this.appliedTypeFilters.push(typeId);
        },
        removeTypeFilter(removedType) {
            this.appliedTypeFilters = this.appliedTypeFilters.filter(type => type != removedType);
        },

        /* Regulation Filter */
        addRegulationFilter(regulationId) {
            this.appliedRegulationFilters.push(regulationId);
        },
        removeRegulationFilter(removedRegulation) {
            this.appliedRegulationFilters = this.appliedRegulationFilters.filter(regulation => regulation != removedRegulation);
        },
    },
    computed: {
        getAvailableTypeFilters() {
            return TYPES.filter(type => !this.appliedTypeFilters.includes(type.id));
        },

        getAvailableRegulationFilters() {
            return REGULATIONS.filter(reg => !this.appliedRegulationFilters.includes(reg.id));
        },
        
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
            
            // Apply Type Filter
            if (this.appliedTypeFilters.length == 1) {
                pkmnList = pkmnList.filter(pkmn => {
                    return this.appliedTypeFilters.includes(pkmn.type1) || this.appliedTypeFilters.includes(pkmn.type2);
                });
            } else if (this.appliedTypeFilters.length == 2) {
                pkmnList = pkmnList.filter(pkmn => {
                    return this.appliedTypeFilters.includes(pkmn.type1) && this.appliedTypeFilters.includes(pkmn.type2);
                });
            }

            // Apply Regulation Filter
            if (this.appliedRegulationFilters.length > 0) {
                pkmnList = pkmnList.filter(pkmn => {
                    return this.appliedRegulationFilters.every(regulation => pkmn.regulations.includes(regulation));
                });
            }

            // Sort Pokemon (Always sort last)
            pkmnList = (this.sortPkmnAsc) ? pkmnList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(a,b))
                : pkmnList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(b,a));

            return pkmnList;
        }
    }
});