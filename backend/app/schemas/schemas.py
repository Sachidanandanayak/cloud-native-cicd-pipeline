from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# --- Token Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# --- User Schemas ---
class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# --- Metric Schemas ---
class MetricBase(BaseModel):
    cpu_usage: float
    memory_usage: float
    network_traffic: float

class MetricResponse(MetricBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True

# --- Deployment Schemas ---
class DeploymentBase(BaseModel):
    name: str
    status: str
    duration: str

class DeploymentResponse(DeploymentBase):
    id: int
    user_id: Optional[int]
    created_at: datetime

    class Config:
        from_attributes = True

# --- Cluster Schemas ---
class ClusterBase(BaseModel):
    name: str
    status: str
    nodes: int
    pods: int
    cpu: float
    memory: float

class ClusterResponse(ClusterBase):
    id: int
    last_updated: datetime

    class Config:
        from_attributes = True
