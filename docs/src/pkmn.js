import { getDatabase, query } from "./db.js";
import { QUERY_FORMS, QUERY_MOVESET, QUERY_SPECIES } from "./queries.js";
import { getTypeObject, getCategoryObject, getRegulationLabel, MOVE_CATEGORIES } from "./lookups.js";
import "./components/type-chip.js";
import "./components/filter-chip.js";
import "./components/form/dropdown-control.js";
import "./components/form/filter-dropdown-control.js";
import "./components/form/range-control.js";
import "./components/form/sort-order-control.js"

// Each move sorting option also holds how each field should be sorted
const SORT_OPTIONS = [
    {id: 0, label: "Name", sortingRule: (a,b) => {
        return -a.name.localeCompare(b.name);
    }},
    {id: 1, label: "Type", sortingRule: (a,b) => {
        return -getTypeObject(a.type).label.localeCompare(getTypeObject(b.type).label);
    }},
    {id: 2, label: "Category", sortingRule: (a,b) => {
        return -getCategoryObject(a.category).label.localeCompare(getCategoryObject(b.category).label);
    }},
    {id: 3, label: "Power", sortingRule: (a,b) => {
        if (a.power == null || a.power == undefined) return -1;
        return a.power - b.power;
    }},
    {id: 4, label: "PP", sortingRule: (a,b) => {
        return a.pp - b.pp;
    }},
    {id: 5, label: "Accuracy", sortingRule: (a,b) => {
        if (a.accuracy == null || a.accuracy == undefined) return -1;
        return a.accuracy - b.accuracy;
    }}
]

new Vue({
    el: '#vue-app',
    data: {
        // Sorting & Filtering Controls for Moves
        showMoveControls: window.matchMedia('(min-width: 768px)').matches, // automatically show for desktop, hide for mobile

        sortOptions: SORT_OPTIONS,
        selSortOption: 0,
        sortMovesAsc: false,
        
        typeFilters: [],
        appliedTypeFilters: [],

        appliedCategoryFilters: [],

        minPowerFilter: null,
        maxPowerFilter: null,

        minPpFilter: null,
        maxPpFilter: null,

        minAccuracyFilter: null,
        maxAccuracyFilter: null,

        // Loaded from the URL
        speciesId: -1,
        formId: -1,

        // Loaded from /all/${speciesId} endpoint
        forms: null,
        currentForm: null,
        stats: null,
        type1: null,
        type2: null,
        moveset: null,

        isLoading: false,

        // Move Controls Form (Search & Filter)
        searchMovesTerm: '',
    },
    mounted() {
        const urlParams = new URLSearchParams(window.location.search)
        this.speciesId = urlParams.get('species_id');
        this.formId = urlParams.get('form_id');

        // if species is invalid
        if (this.speciesId == null) {
            window.location.href = './index.html';
        }

        // Loads data
        let db = getDatabase();
        
        db.then(db => {
            this.forms = query(db, QUERY_FORMS, [this.speciesId]);
            
            var form;
            if (this.formId == undefined || this.formId == null) {
                form = this.forms[0];
            } else {
                form = this.forms.find(form => form.id == this.formId);
            }

            // if form is invalid or absent, default to first form
            if (form == null || form == undefined) {
                form = this.forms[0];
            }

            this.forms.forEach(form => {
                form.img_url = `./assets/img/pkmn/${form.img_url}`;
            });

            this.currentForm = form;
            
            this.currentForm.abilities = JSON.parse(this.currentForm.abilities);
            this.currentForm.abilities.forEach(ability => {
                ability.is_hidden = (ability.is_hidden != null && ability.is_hidden != undefined);
            });
            this.currentForm.abilities.sort((a, b) => a.is_hidden - b.is_hidden);

            this.currentForm.regulations = JSON.parse(this.currentForm.regulations);

            this.stats = [
                {label: "HP", value: form.hp},
                {label: "Attack", value: form.attack},
                {label: "Defense", value: form.defense},
                {label: "Sp. Attack", value: form.sp_attack},
                {label: "Sp.Defense", value: form.sp_defense},
                {label: "Speed", value: form.speed},
            ]
            this.type1 = form.type1;
            if (form.type2 != null) 
                this.type2 = form.type2;
            
            this.moveset = query(db, QUERY_MOVESET, [form.moveset_id]);

            // get list of unique types in movelist
            this.typeFilters = [...new Set(this.moveset.map(move => move.type))]
                .map(type => getTypeObject(type));
            this.isLoading = true;  
        });
    },
    methods: {
        getProgressColor(value) {
            const percentage = Math.min(Math.max(value, 0), 1);

            let hue;

            if (percentage < 0.5) {
                // Red (0) -> Green (90)
                hue = (percentage / 0.5) * 90;
            } else {
                // Green (60) -> Blue (200)
                hue = 90 + ((percentage - 0.5) / 0.5) * 110;
            }

            return `hsl(${hue}, 100%, 45%)`;
        },
        onFormClick(form_id) {
            window.location.href = `./pkmn.html?species_id=${this.speciesId}&form_id=${form_id}`;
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
         * Wrapper method for getCategoryObject to be used in html
         * @param {int} category_id 
         * @returns 
         */
        getCategoryObject(category_id) {
            return getCategoryObject(category_id);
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
            this.appliedTypeFilters.push(typeId);
        },
        removeTypeFilter(removedType) {
            this.appliedTypeFilters = this.appliedTypeFilters.filter(type => type != removedType);
        },

        /* Category Filter */
        addCategoryFilter(categoryId) {
            this.appliedCategoryFilters.push(categoryId);
        },
        removeCategoryFilter(removedCategory) {
            this.appliedCategoryFilters = this.appliedCategoryFilters.filter(category => category != removedCategory);
        }
    },
    computed: {
        getAvailableTypeFilters() {
            return this.typeFilters.filter(type => !this.appliedTypeFilters.includes(type.id));
        },
        getAvailableCategoryFilters() {
            return MOVE_CATEGORIES.filter(category => !this.appliedCategoryFilters.includes(category.id));
        },

        /**
         * @returns Sum total of every stat number
         */
        getBST() {
            return this.stats.reduce((bst, stat) => bst += stat.value, 0);
        },
        /**
         * Returns the current moveset based on the moveset_id in the current form
         * 
         * Also applies search & filter controls
         */
        moveList() {
            const regex = new RegExp(this.searchMovesTerm, 'i');

            let moveList = this.moveset;

            // Apply Search Term
            moveList = moveList.filter(move => {
                return regex.test(move.name);
            });

            // Apply Type Filter
            if (this.appliedTypeFilters.length > 0) {
                moveList = moveList.filter(move => {
                    return this.appliedTypeFilters.includes(move.type);
                })
            }

            // Apply Category Filter
            if (this.appliedCategoryFilters.length > 0) {
                moveList = moveList.filter(move => {
                    return this.appliedCategoryFilters.includes(move.category);
                })      
            }
            
            // Apply Power Filter
            moveList = moveList.filter(move => {
                var min = 0;
                if (this.minPowerFilter != null && this.minPowerFilter != "") {
                    min = this.minPowerFilter;
                }

                var max = 1000;
                if (this.maxPowerFilter != null && this.maxPowerFilter != "") {
                    max = this.maxPowerFilter;
                }

                return move.power >= min && move.power <= max;
            });

            // Apply PP Filter
            moveList = moveList.filter(move => {
                var min = 0;
                if (this.minPpFilter != null && this.minPpFilter != "") {
                    min = this.minPpFilter;
                }

                var max = 1000;
                if (this.maxPpFilter != null && this.maxPpFilter != "") {
                    max = this.maxPpFilter;
                }

                return move.pp >= min && move.pp <= max;
            });

            // Apply Accuracy Filter
            moveList = moveList.filter(move => {
                var min = 0;
                if (this.minAccuracyFilter != null && this.minAccuracyFilter != "") {
                    min = this.minAccuracyFilter;
                }

                var max = 1000;
                if (this.maxAccuracyFilter != null && this.maxAccuracyFilter != "") {
                    max = this.maxAccuracyFilter;
                }

                return move.accuracy >= min && move.accuracy <= max;
            });

            // Sort Moves (Always sort last)
            moveList = (this.sortMovesAsc) ? moveList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(a,b))
                : moveList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(b,a));

            return moveList;
        },
    }
});