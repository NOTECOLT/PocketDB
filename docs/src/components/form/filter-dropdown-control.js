/* Form Control for list for filter dropdown */

Vue.component("filter-dropdown-control", {
    props: [
        "label",
        "dropdownOptions", // dropdown Options can be objects with an id (number) and a label (string)
        "disabled",
    ],
    methods: {
        onChange(event) {
            this.$emit("add", Number(event.target.value));
            event.target.value = -1;
        }
    },
    template: /* html */`
    <div class="form-option">
        <span class="note">{{ label }}</span>
        <select :value="-1" @change="onChange" :disabled="disabled">
            <option :value="-1" disabled>Add filter</option>
            <option v-for="dropdownOption in dropdownOptions" :key="dropdownOption.id" :value="dropdownOption.id">{{ dropdownOption.label }}</option>
        </select>
    </div>
    `
});