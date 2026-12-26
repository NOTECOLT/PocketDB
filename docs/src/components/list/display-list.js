/* Display List component */

Vue.component("display-list", {
    props: [
        "items",
        "itemComponent" // must be of type move-item, ability-item, etc.
    ],
    template: /* html*/`
    <div class="display-list">
        <component 
            v-for="item in items"
            :key="item.id"
            :is="itemComponent"
            :item="item">
        </component>
    </div>
    `
});