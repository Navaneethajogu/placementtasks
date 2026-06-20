# Context Manager
class Demo:
    def __enter__(self):
        print("Open")

    def __exit__(self, a, b, c):
        print("Close")

# Iterator
class Numbers:
    def __iter__(self):
        return iter([1, 2, 3])

with Demo():
    print("Welcome to python")

for i in Numbers():
    print(i)
    
    