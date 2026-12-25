Vue.component("ability-item", {
    props: [
        "item"
    ],
    template: /* html */` 
    <div class="info-box ability-wrapper fade-in-up">
        <div><p class="name">{{ item.name }} <span v-if="item.is_hidden" class="note"><br>(Hidden Ability)</span></p></div>
        <div><p style="font-weight: light;">{{ item.description }}</p></div>
    </div>    
    `
});