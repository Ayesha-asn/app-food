import pymysql
from database import SessionLocal, engine
import models

def create_database():
    # Use SQLAlchemy to drop and create tables
    models.Base.metadata.drop_all(bind=engine)
    models.Base.metadata.create_all(bind=engine)

# Mock data
mock_restaurants = [
  {
    "name": "The Rustic Slice",
    "category": "Italian • Pizza",
    "image_url": "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "rating": "4.8",
    "delivery_time": "20-30 min"
  },
  {
    "name": "Burger & Co.",
    "category": "American • Burgers",
    "image_url": "https://images.unsplash.com/photo-1586816001966-79b736744398?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "rating": "4.6",
    "delivery_time": "15-25 min"
  },
  {
    "name": "Tokyo Bites",
    "category": "Japanese • Sushi",
    "image_url": "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "rating": "4.9",
    "delivery_time": "30-45 min"
  },
  {
    "name": "Green Bowl Healthy",
    "category": "Healthy • Salads",
    "image_url": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "rating": "4.7",
    "delivery_time": "10-20 min"
  },
  {
    "name": "Spicy Dragon",
    "category": "Chinese • Asian",
    "image_url": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "rating": "4.5",
    "delivery_time": "25-35 min"
  },
  {
    "name": "El Camino Tacos",
    "category": "Mexican • Tacos",
    "image_url": "https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "rating": "4.8",
    "delivery_time": "15-25 min"
  }
]

def seed_db():
    # Make sure tables exist
    models.Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        # Check if we already have data
        count = db.query(models.Restaurant).count()
        if count == 0:
            for r in mock_restaurants:
                restaurant = models.Restaurant(**r)
                db.add(restaurant)
                db.flush() # flush to get the id assigned

                menu_items = [
                    {"name": "Classic Burger", "description": "Juicy beef patty with lettuce, tomato, and our secret sauce.", "price": "$12.99", "image_url": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
                    {"name": "Cheese Pizza", "description": "Classic cheese pizza with a perfect crust.", "price": "$14.99", "image_url": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
                    {"name": "Spicy Noodles", "description": "Wok-tossed noodles with chili, garlic, and fresh vegetables.", "price": "$11.50", "image_url": "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
                    {"name": "Caesar Salad", "description": "Crisp romaine, parmesan, croutons, and Caesar dressing.", "price": "$9.00", "image_url": "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
                ]
                for m in menu_items:
                    menu_item = models.MenuItem(restaurant_id=restaurant.id, **m)
                    db.add(menu_item)
            db.commit()
            print("Database seeded successfully with mock restaurants and menu items.")
        else:
            print("Database already contains data. Skipping seed.")
    finally:
        db.close()

if __name__ == "__main__":
    print("Creating database...")
    create_database()
    print("Seeding data...")
    seed_db()
    print("Done!")
