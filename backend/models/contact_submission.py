from datetime import datetime, timezone

from sqlalchemy.orm import Mapped, mapped_column

from core.database import Base


class ContactSubmission(Base):
    __tablename__ = "contact_submissions"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    email: Mapped[str]
    inquiry_type: Mapped[str]
    message: Mapped[str]
    submitted_at: Mapped[datetime] = mapped_column(
        default=lambda: datetime.now(timezone.utc)
    )
    is_read: Mapped[bool] = mapped_column(default=False)
