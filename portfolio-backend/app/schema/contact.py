from pydantic import BaseModel,EmailStr 
from datetime import datetime
from enum import Enum

class ServiceType(str,Enum):
    marketing_website = "marketing_website" #"Marketing / Landing Website"
    custom_app = "custom_app" #"Custom Web Application"
    automation = "automation" #"Automation / Workflow Optimization"
    api_integration = "api_integration" #"API Integration / Connectivity"
    data_integration = "data_integration" #"Data Migration / ETL & ELT Devlopment"

    other = "other" #"Other"

class ContactInput(BaseModel):
    firstName: str 
    lastName: str | None = None
    email: EmailStr
    phone: str | None = None 
    message: str | None = None 
    service: ServiceType | None = None   #Optional[List[ServiceType]] = None

class ContactOutput(ContactInput):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

