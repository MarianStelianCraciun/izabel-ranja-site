from sqlalchemy.orm import Mapped, mapped_column

from core.database import Base


class DesignerProfile(Base):
    __tablename__ = "designer_profiles"

    id: Mapped[int] = mapped_column(primary_key=True, default=1)
    bio_paragraph_1: Mapped[str]
    bio_paragraph_2: Mapped[str]
    tagline: Mapped[str]
    discipline: Mapped[str]
    studio: Mapped[str]
    education: Mapped[str]
    practice: Mapped[str]
