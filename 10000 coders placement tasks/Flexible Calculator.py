# Lambda + *args
add = lambda *args: sum(args)

def multiply(*args):
    result = 1
    for i in args:
        result *= i
    return result

# Recursion
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print("Addition:", add(10, 20, 30))
print("Multiplication:", multiply(2, 3, 4))
print("Factorial:", factorial(5))