/* Sort Order Control for ranges */

Vue.component("sort-order-control", {
    props: [
        "label",
        "toggle"
    ],
    template: /* html */`
    <div class="form-option form-option-center form-option-fit">
        <span class="note">{{ label }}</span>
        <div class="form-controls">
            <button type="button" @click="$emit('update:toggle', true)" :disabled="toggle">&uarr;</button>
            <button type="button" @click="$emit('update:toggle', false)" :disabled="!toggle">&darr;</button>
        </div>
    </div>
    `
});