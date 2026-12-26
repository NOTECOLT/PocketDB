/* Query Forms */

/**
 * Used for queryForms function.
 * ALL - Every form will be queried
 * SPECIES - Forms will be queried by a single species id
 * MOVE - Forms will be queried by move id
 */
export const FORM_FILTERS = {
    ALL: "all",
    SPECIES: "species",
    MOVE: "move",
    ABILITY: "ability"
};

export const queryForms = (filter = FORM_FILTERS.ALL) => {
    var query = `
    SELECT
        f.id,
        f.species_id,
        f.name,
        f.img_url,
        f.form_type,
        f.type1,
        f.type2,
        f.hp,
        f.attack,
        f.defense,
        f.sp_attack,
        f.sp_defense,
        f.speed,
        f.moveset_id,
        (
            SELECT json_group_array(
                json_object(
                    'id', a.id,
                    'name', a.name,
                    'description', a.description,
                    'is_hidden', fa.is_hidden
                )
            )
            FROM form_abilities fa
            JOIN abilities a ON fa.ability_id = a.id
            WHERE fa.form_id = f.id
        ) AS abilities,
        (
            SELECT json_group_array(r.regulation_id)
            FROM regulations r
            WHERE r.form_id = f.id
        ) AS regulations
    FROM forms f
    `;

   if (filter == FORM_FILTERS.SPECIES) {
        query += `
        WHERE f.species_id = ?
        `;
    } else if (filter == FORM_FILTERS.MOVE) {
        query += `
        WHERE f.moveset_id IN (
            SELECT ms.moveset_id
            FROM movesets ms
            WHERE ms.move_id = ?)
        `;
    } else if (filter == FORM_FILTERS.ABILITY) {
        query += `
        WHERE f.id IN (
            SELECT fa.form_id
            FROM form_abilities fa
            WHERE fa.ability_id = ?)
        `;   
    }

    query += `
        ORDER BY f.species_id, f.id;
    `;

    return query;
}

export const QUERY_MOVE = `
SELECT 
    m.id,
    m.name,
    m.type,
    m.category,
    m.pp,
    m.power,
    m.accuracy,
    m.description
FROM
    moves m
WHERE
    m.id=?;
`;

export const QUERY_ABILITY = `
SELECT 
    a.id,
    a.name,
    a.description
FROM
    abilities a
WHERE
    a.id=?;
`;

export const QUERY_MOVESET = `
SELECT 
	ms.moveset_id,
    m.id,
    m.name,
    m.type,
    m.category,
    m.pp,
    m.power,
    m.accuracy,
    m.description
FROM
    movesets ms
LEFT JOIN moves m
    ON ms.move_id = m.id
WHERE
    ms.moveset_id=?;
`;