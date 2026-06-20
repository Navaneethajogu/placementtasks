import time

# Decorator
def timer(func):
    def wrapper():
        start = time.time()
        func()
        print("Time:", time.time() - start)
    return wrapper

# Generator
def read_file(file):
    with open(file, "r") as f:
        for line in f:
            yield line

@timer
def analyze():
    lines = list(read_file("sample.txt"))

    words = [word for line in lines for word in line.split()]

    print("Lines:", len(lines))
    print("Words:", len(words))

analyze()