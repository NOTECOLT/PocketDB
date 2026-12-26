/* Pokemon Grid component with Controls*/
import { getTypeObject, getRegulationLabel, TYPES, REGULATIONS } from "../lookups.js";
import "./filter-chip.js";
import "./grid/display-grid.js";
import "./form/dropdown-control.js";
import "./form/filter-dropdown-control.js";
import "./form/range-control.js";
import "./form/toggle-control.js";
import "../lib/stuck-directive.js";

// Each move sorting option also holds how each field should be sorted
const SORT_OPTIONS = [
    {id: 0, label: "Dex Number", sortingRule: (a,b) => {
        return a.species_id - b.species_id;
    }},
    {id: 1, label: "Name", sortingRule: (a,b) => {
        return -a.name.localeCompare(b.name);
    }},
]

Vue.component("pkmn-grid-browser", {
    props: [
        "pkmns",
    ],
    data() {
        return {
            // automatically show for desktop, hide for mobile
            showGridControls: window.matchMedia('(min-width: 768px)').matches, 
            
            // Sorting & Filtering Controls for Moves
            searchPkmnTerm: '',

            sortOptions: SORT_OPTIONS,
            selSortOption: 0,
            sortPkmnAsc: true,

            appliedTypeFilters: [],
            appliedRegulationFilters: [],

            showAltForms: true,
        }
    },
    methods: {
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
        filteredPkmnList() {
            const regex = new RegExp(this.searchPkmnTerm, 'i');
            let filteredPkmnList = this.pkmns;

            // remove all alt forms
            if (!this.showAltForms) {
                const uniqueSpecies = new Set();
                filteredPkmnList = filteredPkmnList.filter(form => {
                    if (uniqueSpecies.has(form.species_id)) {
                        return false;
                    }

                    uniqueSpecies.add(form.species_id);
                    return true;
                })
            }

            // apply search
            filteredPkmnList = filteredPkmnList.filter(pkmn => {
                return regex.test(pkmn.name);
            })
            
            // Apply Type Filter
            if (this.appliedTypeFilters.length == 1) {
                filteredPkmnList = filteredPkmnList.filter(pkmn => {
                    return this.appliedTypeFilters.includes(pkmn.type1) || this.appliedTypeFilters.includes(pkmn.type2);
                });
            } else if (this.appliedTypeFilters.length == 2) {
                filteredPkmnList = filteredPkmnList.filter(pkmn => {
                    return this.appliedTypeFilters.includes(pkmn.type1) && this.appliedTypeFilters.includes(pkmn.type2);
                });
            }

            // Apply Regulation Filter
            if (this.appliedRegulationFilters.length > 0) {
                filteredPkmnList = filteredPkmnList.filter(pkmn => {
                    return this.appliedRegulationFilters.every(regulation => pkmn.regulations.includes(regulation));
                });
            }

            // Sort Pokemon (Always sort last)
            filteredPkmnList = (this.sortPkmnAsc) ? filteredPkmnList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(a,b))
                : filteredPkmnList.sort((a,b) => SORT_OPTIONS[this.selSortOption].sortingRule(b,a));

            return filteredPkmnList;
        }
    },
    template: /* html*/`
        <div>
            <!-- Control bar -->
            <form v-stuck>
                <div class="form-row">
                    <div class="search-bar-wrapper">
                        <p class="note-toggle note" @click="showGridControls = !showGridControls">
                            ({{ showGridControls ? 'Hide Filters' : 'Show Filters' }})
                        </p>

                        <input class="search-bar" type="search" id="search-pkmn-bar" name="search-pkmn" placeholder="Search Pokemon" v-model="searchPkmnTerm"/>
                    </div>
                    <template v-if="showGridControls">
                        <!-- Show All Forms -->
                        <toggle-control
                            label="Show All Forms"
                            :toggle.sync="showAltForms"
                            true-label="Show"
                            false-label="Hide">
                        </toggle-control>

                        <!-- Sort Order -->
                        <toggle-control
                            label="Sort Order"
                            :toggle.sync="sortPkmnAsc"
                            true-label="\u2191"
                            false-label="\u2193">
                        </toggle-control>

                        <!-- Sort Moves -->
                        <dropdown-control 
                            label="Sort Pokemon" 
                            :dropdown-options="sortOptions" 
                            :selected-option.sync="selSortOption">
                        </dropdown-control>

                        <div class="form-row-break"></div>

                        <!-- Filter Types -->
                        <filter-dropdown-control 
                            label="Filter Types" 
                            :dropdown-options="getAvailableTypeFilters" 
                            :disabled="appliedTypeFilters.length >= 2"
                            @add="addTypeFilter">
                        </filter-dropdown-control>
                
                        <!-- Filter Regulations -->
                        <filter-dropdown-control 
                            label="Filter Regulations" 
                            :dropdown-options="getAvailableRegulationFilters" 
                            @add="addRegulationFilter">
                        </filter-dropdown-control>
                    </template>
                </div>

                <template v-if="showGridControls">
                    <p>Applied Filters:</p>
                    <div>
                        <p class="note" v-if="appliedTypeFilters.length == 0 && appliedRegulationFilters.length == 0">(No Applied Filters)</p>
                        <filter-chip
                            v-for="typeFilter in appliedTypeFilters"
                            :key="'type-' + typeFilter"
                            :label="getTypeObject(typeFilter).label"
                            v-on:click="removeTypeFilter(typeFilter)">
                        </filter-chip>
                        <filter-chip 
                            v-for="regulationFilter in appliedRegulationFilters" 
                            :key="'regulation-' + regulationFilter"
                            :label="getRegulationLabel(regulationFilter)"
                            v-on:click="removeRegulationFilter(regulationFilter)">
                        </filter-chip>
                    </div>
                </template>
                <br>
                <p class="note">(Showing {{ filteredPkmnList.length }} Pokemon)</p>
            </form>

            <display-grid 
                :pkmns="filteredPkmnList">
            </display-grid>
        </div>
    `
});