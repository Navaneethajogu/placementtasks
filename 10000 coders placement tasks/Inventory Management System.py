from collections import deque

# Inventory
inventory = {
    "T-Shirt": 10,
    "Frock": 5,
    "pants": 3
}

# Queue (Orders)
orders = deque(["T-Shirt", "Frock"])
print("Order:", orders.popleft())

# Stack (Returns)
returns = ["Frock", "pants"]
print("Return:", returns.pop())

# Inventory Stock
for item, qty in inventory.items():
    print(item, qty)