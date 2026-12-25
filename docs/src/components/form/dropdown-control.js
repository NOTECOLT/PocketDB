/* Form Control for list for dropdown */

Vue.component("dropdown-control", {
    props: [
        "label",
        "dropdownOptions", // dropdown Options can be objects with an id (number) and a label (string)
        "selectedOption", // Selected Option is supposed to be a number
    ],
    template: /* html */`
    <div class="form-option">
        <span class="note">{{ label }}</span>
        <select :value="selectedOption" @input="$emit('update:selectedOption', Number($event.target.value))">
            <option v-for="dropdownOption in dropdownOptions" :key="dropdownOption.id" :value="dropdownOption.id">{{ dropdownOption.label }}</option>
        </select>
    </div>
    `
});