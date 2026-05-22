from sqlalchemy import Column, Integer, String
from database import Base

class Restaurant(Base):
    __tablename__ = "restaurants"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), index=True)
    category = Column(String(255))
    image_url = Column(String(1024))
    rating = Column(String(50))
    delivery_time = Column(String(50))

class MenuItem(Base):
    __tablename__ = "menu_items"

    id = Column(Integer, primary_key=True, index=True)
    restaurant_id = Column(Integer, index=True)
    name = Column(String(255))
    description = Column(String(1024))
    price = Column(String(50))
    image_url = Column(String(1024))

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    restaurant_id = Column(Integer, index=True)
    customer_name = Column(String(255))
    total_amount = Column(String(50))
    status = Column(String(50), default="pending")

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, index=True)
    menu_item_id = Column(Integer)
    quantity = Column(Integer)
    price = Column(String(50))
