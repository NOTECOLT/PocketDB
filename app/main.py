from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.routers.pkmn_router import router as pkmn_router

async def lifespan(app: FastAPI):
    print("pocketdb starting.")

    # Add Routers
    app.include_router(pkmn_router)
    app.mount("", StaticFiles(directory="static"), name="static")
    print("Initialized routers.")

    yield
    
    print("pocketdb closing.")


app = FastAPI(lifespan=lifespan)
