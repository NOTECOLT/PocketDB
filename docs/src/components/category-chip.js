import { getCategoryObject } from "../lookups.js";

/* Chip that Displays Type */

Vue.component("category-chip", {
    props: ["category"],
    computed: {
        categoryObject() {
            return getCategoryObject(this.category);
        }
    },
    template: /* html */`
    <span class="category-chip" 
            :style="{ color: categoryObject.color, backgroundColor: categoryObject.bg }">
        {{ categoryObject.label }}</span>
    `
});