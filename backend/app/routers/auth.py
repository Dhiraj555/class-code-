from fastapi import APIRouter, HTTPException
from app.schemas.auth import LoginRequest, LoginResponse

router = APIRouter(prefix="/api/auth", tags=["Auth"])

@router.post("/login", response_model=LoginResponse)
def login(data: LoginRequest):

    # Dummy credentials (Phase-1)
    if data.email != "admin@school.com" or data.password != "admin123":
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {
        "token": "dummy-jwt-token",
        "role": "SCHOOL_ADMIN",
        "school_id": 1
    }
