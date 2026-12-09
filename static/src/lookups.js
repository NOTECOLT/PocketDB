export function getTypeLabel(value) {
    return TYPES[value].label;
}

export function getTypeBG(value) {
    return TYPES[value].bg;
}

export function getTypeColor(value) {
    return TYPES[value].color;
}

export function getTypeObject(value) {
    if (value == null || value == undefined) return null;
    return TYPES[value];
}

const TYPES = [
    {label: "Normal", bg: "#c1b8a9", color: "black"},       // 0
    {label: "Fire", bg:"#ef824fff", color: "white"},         // 1
    {label: "Fighting", bg:"#b42d1eff", color: "white"},     // 2
    {label: "Water", bg:"#63b0fdff", color: "black"},        // 3
    {label: "Flying", bg:"#afcdffff", color: "black"},       // 4
    {label: "Grass", bg:"#36c267ff", color: "white"},        // 5
    {label: "Poison", bg:"#a551d6ff", color: "white"},       // 6
    {label: "Electric", bg:"#f5e944ff", color: "black"},     // 7
    {label: "Ground", bg:"#6e4328ff", color: "white"},       // 8
    {label: "Psychic", bg:"#f58cc4ff", color: "black"},      // 9
    {label: "Rock", bg:"#a87631ff", color: "white"},         // 10
    {label: "Ice", bg:"#35ecf9ff", color: "black"},          // 11
    {label: "Bug", bg:"#8fc357ff", color: "Black"},          // 12
    {label: "Dragon", bg:"#3f3cd3ff", color: "white"},       // 13
    {label: "Ghost", bg:"#69528eff", color: "white"},        // 14
    {label: "Dark", bg:"#574040ff", color: "white"},         // 15
    {label: "Steel", bg:"#859aaaff", color: "white"},        // 16
    {label: "Fairy", bg:"#e858e3ff", color: "white"},        // 17
    {label: "Stellar", bg:"#86dee5ff", color: "black"},      // 18
    {label: "???", bg:"#395d60ff", color: "white"}           // 19
    ]

export const FORM_TYPES = [
    null,               // 0, default value
    "Mega Evolution"    // 1
    ]