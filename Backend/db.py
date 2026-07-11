from django.db import connection


def get_db_cursor():
    return connection.cursor()


def execute_query(query, params=None):
    cursor = get_db_cursor()
    if params:
        cursor.execute(query, params)
    else:
        cursor.execute(query)
    return cursor


def fetch_all(query, params=None):
    cursor = execute_query(query, params)
    columns = [col[0] for col in cursor.description] if cursor.description else []
    rows = cursor.fetchall()
    return [dict(zip(columns, row)) for row in rows]


def fetch_one(query, params=None):
    cursor = execute_query(query, params)
    columns = [col[0] for col in cursor.description] if cursor.description else []
    row = cursor.fetchone()
    if row:
        return dict(zip(columns, row))
    return None


def insert(query, params=None):
    cursor = execute_query(query, params)
    return cursor.lastrowid


def update(query, params=None):
    cursor = execute_query(query, params)
    return cursor.rowcount


def delete(query, params=None):
    cursor = execute_query(query, params)
    return cursor.rowcount
