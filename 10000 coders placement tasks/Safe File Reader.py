# Safe File Reader

file_name = input("Enter file name: ")

try:
    with open(file_name, "r") as file:
        content = file.read()

    print("\nFile Contents:")
    print(content)

except FileNotFoundError:
    print("Error: File not found. Please check the file name.")

finally:
    print("File operation completed.")