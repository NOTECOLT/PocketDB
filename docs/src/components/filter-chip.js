/* Clickable Chip used for filter */

Vue.component("filter-chip", {
    props: [
        "label",
        "color",
    ],
    template: /* html */`
    <span class="filter-chip"
            :style="{ backgroundColor: color }"
            @click="$emit('click', $event)">
        <span>
            {{ label }}
        </span>
        <span>
            &#10005;
        </span>
    </span> 
    `
});