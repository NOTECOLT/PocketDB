export const QUERY_POKEMON = `
SELECT 
    f.id,
    f.species_id,
    f.name,
    f.img_url
FROM 
    forms f
ORDER BY
    species_id;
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

export const queryForms = (isQueryAll) => {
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

    if (!isQueryAll) {
        query += " WHERE f.species_id=?"
    }

    query += ";"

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