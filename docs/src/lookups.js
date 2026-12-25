export function getTypeObject(type_id) {
    if (type_id == null || type_id == undefined) return null;
    return TYPES[type_id];
}

export function getCategoryObject(category_id) {
    if (category_id == null || category_id == undefined) return null;
    return MOVE_CATEGORIES[category_id]; 
}

export function getRegulationLabel(regulation_id) {
    if (regulation_id == null || regulation_id == undefined) return null;
    return REGULATIONS[regulation_id].label; 
}

export const TYPES = [
    {label: "Normal", bg: "#c1b8a9", color: "black", id: 0},        // 0
    {label: "Fire", bg:"#ef824fff", color: "white", id: 1},         // 1
    {label: "Fighting", bg:"#b42d1eff", color: "white", id: 2},     // 2
    {label: "Water", bg:"#63b0fdff", color: "black", id: 3},        // 3
    {label: "Flying", bg:"#afcdffff", color: "black", id: 4},       // 4
    {label: "Grass", bg:"#36c267ff", color: "white", id: 5},        // 5
    {label: "Poison", bg:"#a551d6ff", color: "white", id: 6},       // 6
    {label: "Electric", bg:"#f4d34fff", color: "black", id: 7},     // 7
    {label: "Ground", bg:"#6e4328ff", color: "white", id: 8},       // 8
    {label: "Psychic", bg:"#f58cc4ff", color: "black", id: 9},      // 9
    {label: "Rock", bg:"#a87631ff", color: "white", id: 10},        // 10
    {label: "Ice", bg:"#a9eeffff", color: "black", id: 11},         // 11
    {label: "Bug", bg:"#8fc357ff", color: "Black", id: 12},         // 12
    {label: "Dragon", bg:"#3f3cd3ff", color: "white", id: 13},      // 13
    {label: "Ghost", bg:"#69528eff", color: "white", id: 14},       // 14
    {label: "Dark", bg:"#574040ff", color: "white", id: 15},        // 15
    {label: "Steel", bg:"#859aaaff", color: "white", id: 16},       // 16
    {label: "Fairy", bg:"#e858e3ff", color: "white", id: 17},       // 17
    {label: "Stellar", bg:"#86dee5ff", color: "black", id: 18},     // 18
    {label: "???", bg:"#395d60ff", color: "white", id: 19}          // 19
    ]

export const MOVE_CATEGORIES = [
    {label: "Physical", bg: "#e97b52", color: "black", id: 0},      // 0
    {label: "Special", bg: "#c9a76b", color: "black", id: 1},       // 1
    {label: "Status", bg:"#7a96b2ff", color: "black", id: 2}        // 2
]

export const REGULATIONS = [
    {label: "M-A", id: 0},         // 0
    {label: "M-B", id: 1},         // 1
    {label: "M-C", id: 2},         // 2
    {label: "M-D", id: 3},         // 3
]

const FORM_TYPES = [
    null,               // 0, default value
    "Mega Evolution"    // 1
]