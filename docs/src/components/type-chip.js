import { getTypeObject } from "../lookups.js";

Vue.component("type-chip", {
    props: ["type"],
    computed: {
        typeObject() {
            return getTypeObject(this.type);
        }
    },
    template: /* html */`
    <span class="type-chip"  
            :style="{ color: typeObject.color, backgroundColor: typeObject.bg }">
        {{ typeObject.label }}</span> 
    `
});