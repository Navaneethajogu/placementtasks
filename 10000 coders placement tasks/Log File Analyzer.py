import re

with open("log.txt") as f:
    logs = f.readlines()

errors = list(
    filter(
        lambda x: re.search("ERROR|WARNING", x),
        logs
    )
)

print(errors)