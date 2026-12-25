/* Sort Order Control for ranges */

Vue.component("toggle-control", {
    props: [
        "label",
        "toggle",
        "trueLabel",
        "falseLabel"
    ],
    template: /* html */`
    <div class="form-option form-option-center form-option-fit">
        <span class="note">{{ label }}</span>
        <div class="form-controls">
            <button type="button" @click="$emit('update:toggle', true)" :disabled="toggle">{{ trueLabel }} </button>
            <button type="button" @click="$emit('update:toggle', false)" :disabled="!toggle">{{ falseLabel }}</button>
        </div>
    </div>
    `
});