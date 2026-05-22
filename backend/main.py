from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List
import models
from database import engine, get_db

# Create the database tables if they don't exist
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="CraveBite API")

# Configure CORS so the React app can access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/restaurants")
def get_restaurants(db: Session = Depends(get_db)):
    restaurants = db.query(models.Restaurant).all()
    return restaurants

@app.get("/api/restaurants/{restaurant_id}/menu")
def get_restaurant_menu(restaurant_id: int, db: Session = Depends(get_db)):
    menu_items = db.query(models.MenuItem).filter(models.MenuItem.restaurant_id == restaurant_id).all()
    return menu_items

class OrderItemCreate(BaseModel):
    menu_item_id: int
    quantity: int
    price: str

class OrderCreate(BaseModel):
    restaurant_id: int
    customer_name: str
    total_amount: str
    items: List[OrderItemCreate]

@app.post("/api/orders")
def create_order(order: OrderCreate, db: Session = Depends(get_db)):
    db_order = models.Order(
        restaurant_id=order.restaurant_id,
        customer_name=order.customer_name,
        total_amount=order.total_amount,
        status="pending"
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    
    for item in order.items:
        db_order_item = models.OrderItem(
            order_id=db_order.id,
            menu_item_id=item.menu_item_id,
            quantity=item.quantity,
            price=item.price
        )
        db.add(db_order_item)
    
    db.commit()
    return db_order

@app.get("/api/restaurants/{restaurant_id}/orders")
def get_restaurant_orders(restaurant_id: int, db: Session = Depends(get_db)):
    orders = db.query(models.Order).filter(models.Order.restaurant_id == restaurant_id).all()
    result = []
    for o in orders:
        items = db.query(models.OrderItem).filter(models.OrderItem.order_id == o.id).all()
        item_details = []
        for i in items:
            menu_item = db.query(models.MenuItem).filter(models.MenuItem.id == i.menu_item_id).first()
            item_name = menu_item.name if menu_item else "Unknown Item"
            item_details.append(f"{i.quantity}x {item_name}")
        
        result.append({
            "id": o.id,
            "customer_name": o.customer_name,
            "total_amount": o.total_amount,
            "status": o.status,
            "items_summary": ", ".join(item_details)
        })
    return result

class OrderStatusUpdate(BaseModel):
    status: str

@app.put("/api/orders/{order_id}/status")
def update_order_status(order_id: int, status_update: OrderStatusUpdate, db: Session = Depends(get_db)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if order:
        order.status = status_update.status
        db.commit()
    return {"status": "success"}

@app.get("/api/orders/{order_id}")
def get_order(order_id: int, db: Session = Depends(get_db)):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
        
    items = db.query(models.OrderItem).filter(models.OrderItem.order_id == order.id).all()
    item_details = []
    for i in items:
        menu_item = db.query(models.MenuItem).filter(models.MenuItem.id == i.menu_item_id).first()
        item_name = menu_item.name if menu_item else "Unknown Item"
        item_details.append(f"{i.quantity}x {item_name}")
    
    return {
        "id": order.id,
        "restaurant_id": order.restaurant_id,
        "customer_name": order.customer_name,
        "total_amount": order.total_amount,
        "status": order.status,
        "items_summary": ", ".join(item_details)
    }
