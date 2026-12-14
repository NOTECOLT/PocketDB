import { getTypeObject, getCategoryObject, getRegulationLabel } from "./lookups.js";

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
        // Sorting Controls
        sortOptions: SORT_OPTIONS,
        selSortOption: 0,
        sortMovesAsc: false,

        // Loaded from the URL
        speciesId: -1,
        formId: -1,

        // Loaded from /all/${speciesId} endpoint
        forms: null,
        currentForm: null,
        stats: null,
        type1: null,
        type2: null,
        movesets: null,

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
            window.location.href = '/index.html';
        }

        // Loads data from webserver
        axios.get(`/all/${this.speciesId}`).then(response => {
            this.forms = response.data[0].forms;

            var form;
            if (this.formId == undefined || this.formId == null) {
                form = this.forms[0];
            } else {
                form = this.forms.find(form => form.id == this.formId)
            }

            // if form is invalid or absent, default to first form
            if (form == null || form == undefined) {
                form = this.forms[0];
            }

            this.currentForm = form;
            this.stats = [
                {label: "HP", value: form.hp},
                {label: "Attack", value: form.attack},
                {label: "Defense", value: form.defense},
                {label: "Sp. Attack", value: form.sp_attack},
                {label: "Sp.Defense", value: form.sp_defense},
                {label: "Speed", value: form.speed},
            ]
            this.type1 = getTypeObject(form.type1);
            this.type2 = getTypeObject(form.type2);
            
            this.movesets = response.data[0].movesets;
            console.log(this.currentForm);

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
            window.location.href = `/pkmn.html?species_id=${this.speciesId}&form_id=${form_id}`;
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
        }
    },
    computed: {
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

            const moveset = this.movesets.find(moveset => moveset.id == this.currentForm.moveset_id);
            let moveList = moveset.moves;

            // Apply Search Term
            moveList = moveList.filter(move => {
                return regex.test(move.name);
            });

            // Sort Moves (Always sort last)
            moveList = (this.sortMovesAsc) ? moveList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(a,b))
                : moveList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(b,a));
            
            console.log(this.selSortOption);
            console.log(moveList);

            return moveList;
        },
    }
});