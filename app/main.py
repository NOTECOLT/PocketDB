from fastapi import FastAPI
from app.routers.cards_router import router as cards_router

async def lifespan(app: FastAPI):
    print("pocketdb starting.")

    # Add Routers
    app.include_router(cards_router)
    print("Initialized routers.")

    yield
    
    print("pocketdb closing.")

app = FastAPI(lifespan=lifespan)
