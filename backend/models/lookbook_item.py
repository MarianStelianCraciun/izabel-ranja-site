from sqlalchemy.orm import Mapped, mapped_column

from core.database import Base


class LookbookItem(Base):
    __tablename__ = "lookbook_items"

    id: Mapped[int] = mapped_column(primary_key=True)
    categories: Mapped[str] = mapped_column(default="[]")
    image_url: Mapped[str | None]
    alt_text: Mapped[str]
    label: Mapped[str]
    corner_label: Mapped[str]
    css_class: Mapped[str]
    display_order: Mapped[int] = mapped_column(default=0)
