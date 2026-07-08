# s = input("enter a string:")

# n = len(s)

# if n % 2 == 0:
#     print(s[n//2-1:n//2+1])
# else:
#     print(s[n//2])

##middle character or number
#################################################

## middle numberssum is equal to first and last digit sum
# n = input("enter a number:")

# a = int(n[0]) + int(n[-1])
# b = 0

# for i in n[1:-1]:
#     b += int(i)

# if a == b:
#     print("equal")
# else:
#     print("not equal")

###########################################################

# n = input()     ##midddle numbers are lessthan first and last digits

# f = int(n[0])
# l = int(n[-1])
# x = True

# for i in n[1:-1]:
#     if int(i) >= f or int(i) >= l:
#         x = False
#         break

# print(x)

################################################################

# s = input()   ##vowels in reverse order
# v = ""
# for i in s:
#     if i in "aeiouAEIOU":
#         v += i

# print(v[::-1])

####################################################################
# s = input()     ##show vowels in single time

# v = ""

# for i in s:
#     if i in "aeiouAEIOU" and i not in v:
#         v += i

# print(v)
#########################################################
## remove vowles
# s = input()

# for i in s:
#     if i not in "aeiouAEIOU":
#         print(i, end="")
#######################################################################
# s = input() ## print without dupicate characters

# for i in s:
#     if s.count(i) == 1:
#         print(i, end="")

#######################################################################
# s = input()   ## print lower to upper and upper to lower

# for i in s:
#     if i.isupper():
#         print(i.lower(), end="")
#     else:
#         print(i.upper(), end="")

#######################################################################
# s = input()    ##given  srting to upppee case letters to reversupperscase letters 2. change to lowercase

# u = ""
# l = ""

# for i in s:
#     if i.isupper():
#         u += i
#     else:
#         l += i

# print(u[::-1] + l)
#####################################################################
# s = input()    ##Convert String to Title Case


# w = s.split()

# for i in w:
#     print(i.capitalize(), end=" ")
############################################################################

# s = input()   ##Convert String to Number
# n = 0

# for i in s:
#     n = n * 10 + int(i)

# print(n)
###########################################################################
# s = input() ##Check if String Contains Only Digits
# x = True

# for i in s:
#     if i < '0' or i > '9':
#         x = False
#         break
# print(x)