from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_admin
from app.models.enquiry import CustomRequirement, RequirementStatus
from app.models.user import User
from app.services.storage import storage_service, StorageError
from app.services.email import email_service
from app.schemas.enquiry import (
    CustomRequirementCreate,
    CustomRequirementUpdateStatus,
    CustomRequirementResponse,
)

router = APIRouter(tags=["Custom Requirements"])


@router.post("", response_model=CustomRequirementResponse, status_code=status.HTTP_201_CREATED)
def submit_custom_requirement(
    req_in: CustomRequirementCreate,
    db: Session = Depends(get_db),
) -> Any:
    """
    Public endpoint for clients to submit complex industrial power and battery requirements.
    Assigns initial status to NEW.
    """
    req_data = req_in.model_dump()
    req_data["status"] = RequirementStatus.NEW

    req = CustomRequirement(**req_data)
    db.add(req)
    db.commit()
    db.refresh(req)

    # Safe email dispatch (never rolls back or fails saved requirement)
    ref_id = f"GEN-REQ-{req.id:05d}"
    time_str = req.created_at.strftime("%Y-%m-%d %H:%M:%S UTC") if req.created_at else None

    email_service.send_custom_requirement_confirmation(
        customer_name=req.customer_name,
        customer_email=req.email,
        reference_id=ref_id,
        product_category=req.product,
        capacity=req.capacity,
        has_attachment=bool(req.document_url),
        created_at_str=time_str,
    )

    email_service.send_admin_notification(
        enquiry_type="Customized Requirement",
        reference_id=ref_id,
        customer_name=req.customer_name,
        company_name=req.company_name,
        email=req.email,
        phone=req.phone,
        summary_details={
            "System Classification": req.product or "N/A",
            "Capacity": req.capacity or "N/A",
            "Battery Specs": req.battery_specifications or "N/A",
            "Backup Desired": req.backup_requirements or "N/A",
            "Equipment Info": req.equipment_information or "N/A",
            "Additional Notes": req.additional_requirements or "N/A",
            "Attachment Document": req.document_name or ("Attached" if req.document_url else "None"),
        },
        created_at_str=time_str,
    )

    return req


@router.get("", response_model=List[CustomRequirementResponse])
def get_custom_requirements(
    db: Session = Depends(get_db),
    status_filter: Optional[RequirementStatus] = Query(None, alias="status", description="Filter by status"),
    search: Optional[str] = Query(None, description="Search by customer name, email, company, or product"),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_admin: User = Depends(get_current_admin),
) -> Any:
    """Admin endpoint to review technical custom requirements with optional status and text search filtering."""
    query = db.query(CustomRequirement)

    if status_filter:
        query = query.filter(CustomRequirement.status == status_filter)

    if search and search.strip():
        raw_term = search.strip()
        term = f"%{raw_term}%"
        filters = [
            CustomRequirement.customer_name.ilike(term),
            CustomRequirement.email.ilike(term),
            CustomRequirement.company_name.ilike(term),
            CustomRequirement.product.ilike(term),
            CustomRequirement.capacity.ilike(term),
        ]
        cleaned_ref = raw_term.upper().replace("GEN-REQ-", "").strip().lstrip("0")
        if cleaned_ref.isdigit():
            filters.append(CustomRequirement.id == int(cleaned_ref))
        elif raw_term.strip() == "0":
            filters.append(CustomRequirement.id == 0)
        query = query.filter(or_(*filters))

    return query.order_by(CustomRequirement.created_at.desc()).offset(skip).limit(limit).all()


@router.get("/{requirement_id}", response_model=CustomRequirementResponse)
def get_custom_requirement_detail(
    requirement_id: int,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin),
) -> Any:
    """Admin endpoint to view full technical specs and attached document URL."""
    req = db.query(CustomRequirement).filter(CustomRequirement.id == requirement_id).first()
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Custom requirement with ID {requirement_id} not found",
        )
    return req


@router.patch("/{requirement_id}/status", response_model=CustomRequirementResponse)
def update_custom_requirement_status(
    requirement_id: int,
    status_update: CustomRequirementUpdateStatus,
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin),
) -> Any:
    """Admin endpoint to update assessment status (NEW -> CONTACTED -> IN_PROGRESS -> QUOTED -> CLOSED)."""
    req = db.query(CustomRequirement).filter(CustomRequirement.id == requirement_id).first()
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Custom requirement with ID {requirement_id} not found",
        )
    req.status = status_update.status
    db.commit()
    db.refresh(req)
    return req


@router.get("/{requirement_id}/document-url", summary="Get Signed Document URL for Custom Requirement")
def get_custom_requirement_document_url(
    requirement_id: int,
    expires_in: int = Query(3600, ge=60, le=86400, description="Expiration in seconds"),
    db: Session = Depends(get_db),
    current_admin: User = Depends(get_current_admin),
) -> Any:
    """
    Admin-only endpoint to generate a secure, temporary signed download URL
    for the customer's attached technical requirement specification.
    """
    req = db.query(CustomRequirement).filter(CustomRequirement.id == requirement_id).first()
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Custom requirement with ID {requirement_id} not found",
        )

    if not req.document_url:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No technical document was attached to this custom requirement.",
        )

    try:
        signed_url = storage_service.get_enquiry_document_signed_url(
            storage_key=req.document_url,
            expires_in=expires_in,
        )
    except StorageError as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"The attached document could not be retrieved from private storage: {str(e)}",
        )

    return {
        "status": "success",
        "requirement_id": req.id,
        "storage_key": req.document_url,
        "document_name": req.document_name or "requirement.pdf",
        "signed_url": signed_url,
        "expires_in_seconds": expires_in,
    }

