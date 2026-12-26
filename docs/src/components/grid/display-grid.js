/* Display Grid component */

Vue.component("display-grid", {
    props: [
        "pkmns",
    ],
    methods: {
        onPkmnClick(species_id, form_id) {
            window.location.href = `./pkmn.html?species_id=${species_id}&form_id=${form_id}`;
        },
    },
    template: /* html*/`
    <div class="display-grid">
        <div v-for="pkmn in pkmns" :key="pkmn.set_id_number">
            <div class="grid-cell-wrapper">
                <div class="grid-pkmn-box">
                    <span class="dex-number">#{{ pkmn.species_id }}</span>
                    <img class="grid-pkmn-img" :src="pkmn.img_url" v-on:click="onPkmnClick(pkmn.species_id, pkmn.id)">
                </div>
                <span class="note">{{pkmn.name}}</span>
            </div>
        </div>
    </div>
    `
});