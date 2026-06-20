class Account:
    def __init__(self, balance):
        self.__balance = balance

    def get_balance(self):
        return self.__balance


class SavingsAccount(Account):
    pass


obj = SavingsAccount(5000)

print("Balance:", obj.get_balance())