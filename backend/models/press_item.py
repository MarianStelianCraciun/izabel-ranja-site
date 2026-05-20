from sqlalchemy.orm import Mapped, mapped_column

from core.database import Base


class PressItem(Base):
    __tablename__ = "press_items"

    id: Mapped[int] = mapped_column(primary_key=True)
    publication: Mapped[str]
    title: Mapped[str | None]
    url: Mapped[str | None]
    date_label: Mapped[str]
    excerpt: Mapped[str]
    display_order: Mapped[int] = mapped_column(default=0)
