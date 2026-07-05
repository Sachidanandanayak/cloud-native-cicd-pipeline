from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.models import Metric, Deployment, Cluster
from app.schemas.schemas import MetricResponse, DeploymentResponse, ClusterResponse

router = APIRouter()

@router.get("/metrics", response_model=List[MetricResponse])
def get_metrics(db: Session = Depends(get_db), limit: int = 100):
    return db.query(Metric).order_by(Metric.timestamp.desc()).limit(limit).all()

@router.get("/deployments", response_model=List[DeploymentResponse])
def get_deployments(db: Session = Depends(get_db), limit: int = 10):
    return db.query(Deployment).order_by(Deployment.created_at.desc()).limit(limit).all()

@router.get("/clusters", response_model=List[ClusterResponse])
def get_clusters(db: Session = Depends(get_db)):
    return db.query(Cluster).all()
