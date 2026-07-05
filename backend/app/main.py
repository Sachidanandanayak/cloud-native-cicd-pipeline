from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base, SessionLocal
from app.routers import auth, api, ws
from app.models import models

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="DeployOps API", version="1.0.0")

# Setup CORS to allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all ports in case Vite uses 5174, 5175, etc.
    allow_credentials=False, # Not needed for Bearer tokens in localStorage
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    # Ensure 500 errors don't cause CORS Network Errors in the browser
    return JSONResponse(
        status_code=500,
        content={"detail": f"Internal Server Error: {str(exc)}"},
        headers={"Access-Control-Allow-Origin": "*"}
    )

# Include API Routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(api.router, prefix="/api", tags=["Data"])
app.include_router(ws.router, prefix="/api/ws", tags=["WebSockets"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the DeployOps API. Go to /docs for Swagger UI."}

# Seed mock data if empty
@app.on_event("startup")
def seed_data():
    db = SessionLocal()
    # Check if clusters exist
    if db.query(models.Cluster).count() == 0:
        clusters = [
            models.Cluster(name="us-east-1-cluster-1", status="Healthy", nodes=12, pods=145, cpu=45.0, memory=62.0),
            models.Cluster(name="us-west-2-cluster-2", status="Healthy", nodes=8, pods=98, cpu=32.0, memory=41.0),
        ]
        db.bulk_save_objects(clusters)
        db.commit()
    
    if db.query(models.Deployment).count() == 0:
        deployments = [
            models.Deployment(name="api-gateway-v2", status="success", duration="2m 14s"),
            models.Deployment(name="payment-worker", status="failed", duration="45s"),
        ]
        db.bulk_save_objects(deployments)
        db.commit()
        
    if db.query(models.Metric).count() == 0:
        import datetime
        now = datetime.datetime.utcnow()
        metrics = []
        # Generate 10 mock data points for the chart
        for i in range(10):
            time_point = now - datetime.timedelta(seconds=(9 - i) * 5)
            # Create a nice wave pattern for network traffic
            traffic = 300 + (i * 50) + (100 * (i % 3))
            metrics.append(models.Metric(timestamp=time_point, cpu_usage=45.0, memory_usage=60.0, network_traffic=traffic))
        db.bulk_save_objects(metrics)
        db.commit()

    if db.query(models.User).count() == 0:
        from app.core.security import get_password_hash
        default_user = models.User(
            email="admin@deployops.com",
            full_name="Admin User",
            hashed_password=get_password_hash("password")
        )
        db.add(default_user)
        db.commit()

    db.close()
