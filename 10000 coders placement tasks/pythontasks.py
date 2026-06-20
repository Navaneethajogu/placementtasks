# Student Data Management System

student_name = input("Enter Student Name: ")
roll_number = input("Enter Roll Number: ")

subjects_list = input(
    "Enter Subjects (comma separated): "
).split(",")

# Remove extra spaces
subjects_list = [subject.strip() for subject in subjects_list]

# Remove duplicates using set
unique_subjects = list(set(subjects_list))

subjects_marks = {}

for subject in unique_subjects:
    mark = int(input(f"Enter marks for {subject}: "))
    subjects_marks[subject] = mark

print("\n----- Student Details -----")
print("Student Name:", student_name)
print("Roll Number:", roll_number)

print("\nSubjects List:")
print(subjects_list)

print("\nUnique Subjects:")
print(unique_subjects)

print("\nSubjects and Marks:")
for subject, mark in subjects_marks.items():
    print(subject, ":", mark)