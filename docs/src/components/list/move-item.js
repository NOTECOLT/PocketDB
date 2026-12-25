Vue.component("move-item", {
    props: [
        "item"
    ],
    template: /* html */` 
    <div class="info-box move-wrapper fade-in-up">
        <div><p class="name">{{ item.name }}</p></div>
        <div class="move-stats">     
            <div><p style="text-align: center; margin: 5px 0;">
                <type-chip :type="item.type"></type-chip></p>
                <p style="text-align: center; margin: 5px 0;">
                <category-chip :category="item.category"></category-chip></p>
            </div>
            <div>
                <p class="note">Power</p>
                <p v-if="item.power">
                    {{ item.power }}
                </p>
                <p v-else>&mdash;</p>
            </div>
            <div>
                <p>{{ item.pp }} <span class="note">PP</span></p>
            </div>
            <div>
                <p class="note">Accuracy</p>
                <p v-if="item.accuracy">
                    {{ item.accuracy }}%
                </p>
                <p v-else>&mdash;</p>                    
            </div>
        </div>
        <div><p style="font-weight: light;">{{ item.description }}</p></div>
    </div>
    `
});