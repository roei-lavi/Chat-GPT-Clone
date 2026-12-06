from typing import Optional
import mysql.connector
from utils.app_config import app_config


# DAL = Data Access Layer: the only file that talks to MySQL directly.
class DAL:
    def _connect(self):
        return mysql.connector.connect(
            host=app_config.mysql_host,
            port=app_config.mysql_port,
            user=app_config.mysql_user,
            password=app_config.mysql_password,
            database=app_config.mysql_database,
        )

    def get_table(self, sql: str, params: tuple = ()) -> list[dict]:
        """SELECT that returns many rows, each row as a dict."""
        connection = self._connect()
        try:
            cursor = connection.cursor(dictionary=True)
            cursor.execute(sql, params)
            return cursor.fetchall()
        finally:
            connection.close()

    def get_scalar(self, sql: str, params: tuple = ()) -> Optional[dict]:
        """SELECT that returns one row (or None)."""
        rows = self.get_table(sql, params)
        return rows[0] if rows else None

    def execute(self, sql: str, params: tuple = ()) -> int:
        """INSERT / UPDATE / DELETE. Returns the new row id for INSERTs."""
        connection = self._connect()
        try:
            cursor = connection.cursor()
            cursor.execute(sql, params)
            connection.commit()
            return cursor.lastrowid
        finally:
            connection.close()


dal = DAL()
