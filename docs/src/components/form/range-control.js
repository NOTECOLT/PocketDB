/* Form Control for ranges */

Vue.component("range-control", {
    props: [
        "label",
        "min",
        "max"
    ],
    template: /* html */`
    <div class="form-option form-option-center">
        <span class="note">{{ label }}</span>
        <div class="form-controls">
            <input class="range-input" type="number" :value="min" @input="$emit('update:min', $event.target.value)" min="0" step="1" placeholder="Min"/>
            <span>-</span>
            <input class="range-input" type="number":value="max" @input="$emit('update:max', $event.target.value)" min="0" step="1" placeholder="Max"/>
        </div>
    </div>
    `
});