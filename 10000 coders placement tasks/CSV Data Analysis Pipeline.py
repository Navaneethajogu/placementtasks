import pandas as pd

df = pd.read_csv("students.csv")

df.fillna(0, inplace=True)

print(df)
print("Average:", df["Marks"].mean())
#import pandas as pd
# import pandas as pd

# df = pd.read_csv("students.csv")

# print(df)
# print(df.columns)
