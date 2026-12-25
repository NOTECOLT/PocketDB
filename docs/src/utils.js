
/**
 * Cleans up misformatted JSON & other values from a form row
 * @param {Object} pkmn pokemon form row as retrieved from queryForms 
 */
export function cleanPokemonData(pkmn) {
    // Format img URL
    pkmn.img_url = `./assets/img/pkmn/${pkmn.img_url}`;

    // Parse Abilities JSON
    pkmn.abilities = JSON.parse(pkmn.abilities);
    pkmn.abilities.forEach(ability => {
        ability.is_hidden = (ability.is_hidden != null && ability.is_hidden != undefined);
    });
    pkmn.abilities.sort((a, b) => a.is_hidden - b.is_hidden);

    // Parse Regulations JSON
    pkmn.regulations = JSON.parse(pkmn.regulations);
}