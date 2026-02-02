from flask import Flask, jsonify, request
from flask_cors import CORS
import datetime

app = Flask(__name__)
CORS(app) 


products = [
    { "id": 1, "name": "T-Shirt", "price": 25, "img": "pic/tshirt.jpg" },
    { "id": 2, "name": "Jeans", "price": 40, "img": "pic/jeans.image.jpg" },
    { "id": 3, "name": "Shoes", "price": 60, "img": "pic/shoes.image.jpg" },
    { "id": 4, "name": "Watch", "price": 80, "img": "pic/watch.image.jpg" },
    { "id": 5, "name": "Bag", "price": 35, "img": "pic/bag.image.jpg" },
     { "id": 6, "name": "Rings", "price": 55, "img":"pic/ring.image.avif" },
     { "id": 7, "name": "Glasses", "price": 30, "img": "pic/glasses.image.jpg" },
     { "id": 8, "name": "Caps", "price": 35, "img": "pic/cap.image.jpg" },
     { "id": 9, "name": "Jacket", "price": 39, "img": "pic/jacket.image.jpg" },
     { "id": 10, "name": "Perfume", "price": 75, "img": "pic/perfume.image.jpg" },
     { "id": 11, "name": "braclet", "price": 50, "img": "pic/braclet.image.jpg" },
     { "id": 12, "name": "Earings", "price": 20, "img": "pic/earings.image.jpg" },
     { "id": 13, "name": "Heel sandals", "price": 60, "img": "pic/heel sandals.image.jpg" },
     { "id": 14, "name": "Head phones", "price": 29, "img": "pic/headphones.image.jpg" },
     { "id": 15, "name": "Ear pods", "price": 22, "img": "pic/earpods.image.jpg" }
]

@app.route('/api/products', methods=['GET'])
def get_products():
    return jsonify(products)

@app.route('/api/checkout', methods=['POST'])
def checkout():
    data = request.json
    user_email = data.get('email', 'Guest') 
    cart_items = data.get('cart', [])
    total_price = data.get('total', 0)
    
    current_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    print(f"\n New Order from: {user_email}")
    print(f" Total: ${total_price}")
    
   
    try:
        with open("orders.txt", "a") as f:
            f.write(f"------------------------------------------------\n")
            f.write(f"User: {user_email}\n")  
            f.write(f"Time: {current_time}\n")
            f.write(f"Amount: ${total_price}\n")
            f.write(f"Items:\n")
            for item in cart_items:
                f.write(f" - {item['name']} (${item['price']})\n")
            f.write(f"------------------------------------------------\n\n")
    except Exception as e:
        print(f"❌ File Error: {e}")

    return jsonify({"status": "success", "message": f"Thanks {user_email}, Order Placed!"})


@app.route('/admin/orders', methods=['GET'])
def view_orders():
    try:
        with open("orders.txt", "r") as f:
            content = f.read()
        
        return f"""
        <html>
            <head>
                <title>Admin Dashboard</title>
                <style>
                    body {{ font-family: sans-serif; padding: 40px; background: #f4f7f6; }}
                    h1 {{ text-align: center; color: #333; }}
                    .container {{ max-width: 800px; margin: auto; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }}
                    pre {{ white-space: pre-wrap; font-size: 15px; background: #fafafa; padding: 15px; border: 1px solid #ddd; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>👑 Customer Orders</h1>
                    <pre>{content}</pre> 
                </div>
            </body>
        </html>
        """
    except FileNotFoundError:
        return "<h2>No orders yet.</h2>"

if __name__ == '__main__':
    app.run(debug=True, port=5000)