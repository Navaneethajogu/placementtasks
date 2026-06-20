# Mutable List
lst = [10, 20, 30,90]
lst[0] = 100
print(lst)

# Immutable Tuple
tup = (60, 20, 50)
print(tup)

# Slicing
print(lst[0:1])

# Scope
x = "Global"

def show():
    y = "Local"
    print(x)
    print(y)

show()