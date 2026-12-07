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
uvicorn app.main:app
```

Head to http://127.0.0.1:8000/index.html to access the webserver