Vue.component("ability-item", {
    props: [
        "item",
        "disabled"
    ],
    methods: {
        onAbilityClick(ability_id) {
            if (this.disabled) return;
            window.location.href = `./ability.html?ability_id=${ability_id}`;
        }
    },
    template: /* html */` 
    <div class="info-box ability-item fade-in-up"
        @click="onAbilityClick(item.id)" 
        :class="{ 'ability-item-static': disabled }">
        <div><p class="name">{{ item.name }} <span v-if="item.is_hidden" class="note"><br>(Hidden Ability)</span></p></div>
        <div><p style="font-weight: light;">{{ item.description }}</p></div>
    </div>    
    `
});