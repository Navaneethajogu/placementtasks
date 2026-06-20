from dataclasses import dataclass

@dataclass(frozen=True)
class User:
    name: str
    age: int

    __slots__ = ("name", "age")

user = User("Navaneetha", 20)

assert user.age > 0

print(f"Name: {user.name}")
print(f"Age: {user.age}")