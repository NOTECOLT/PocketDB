# PocketDB

## Dependencies

The easiest way to install all the project's python dependencies is via anaconda.

| Package | Version |
|-|-
| `fastapi` | `0.128.0` |
| `uvicorn` | `0.40.0` |

## Running

Use uvicorn to run the webserver. By default the app will run on port `8000`.

```
uvicorn app.main:app --reload
```

To to access the webserver remotely on the same network, run the following:

```
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Head to http://127.0.0.1:8000/index.html on your internet browser to access the website.