import sqlite3
from contextlib import closing
from app.config import DATABASE_URL
from app.utils import column_exists

SELECT_FORM_QUERY = """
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
    f.speed
FROM 
    forms f
WHERE
    id=?;
"""

SELECT_FORMS_QUERY = """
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
    f.speed
FROM 
    forms f
WHERE
    species_id=?;
"""

def get_select_all_thumbs_query(cursor: sqlite3.Cursor, filter_options: dict) -> str:
    '''
    Returns the query for selecting all thumbnails from the cards table
    
    :param search_options: Allows the query to filter which cards are returned (by column)
    :type search_options: dict
    '''

    select_all_thumbs_query = """
    SELECT 
        f.id,
        f.species_id,
        f.name,
        f.img_url
    FROM 
        forms f
    ORDER BY
        species_id
    """

    if filter_options == None:
        return select_all_thumbs_query
    
    for key, value in filter_options.items():
        if column_exists(cursor=cursor, table_name="forms", column_name=key):
            select_all_thumbs_query += f" AND {key} = ?"
    
    select_all_form_thumbnails += ";"

    return select_all_form_thumbnails

def select_all_form_thumbnails(filter_options: dict = None) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        # Loop through all filter options and add list of values for prepared statement
        filter_columns = []
        if filter_options != None:
            for key, value in filter_options.items():
                if column_exists(cursor=cursor, table_name="forms", column_name=key):
                    filter_columns.append(value)

        forms = cursor.execute(get_select_all_thumbs_query(cursor, filter_options), filter_columns)
        ret = forms.fetchall()
    connection.close()
    return ret

def select_forms(species_id: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        forms = cursor.execute(SELECT_FORMS_QUERY, [species_id])
        ret = forms.fetchall()
    connection.close()

    return ret

def select_form(id: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        forms = cursor.execute(SELECT_FORM_QUERY, [id])
        ret = forms.fetchall()
    connection.close()
    return ret