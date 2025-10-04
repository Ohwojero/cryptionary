# TODO: Implement Deposit History, Withdrawal, Withdrawal History, Account Features, and Investment Plans

## Investment Plans
- [x] Update InvestmentsService to return investment plans data
- [x] Update dashboard frontend to display plans with styled buttons

## Entities
- [x] Create Account entity (src/entities/account.entity.ts)
- [x] Create Deposit entity (src/entities/deposit.entity.ts)
- [x] Create Withdrawal entity (src/entities/withdrawal.entity.ts)
- [x] Update User entity with relations to Account, Deposit, Withdrawal

## Accounts Module
- [x] Create AccountsModule (src/accounts/accounts.module.ts)
- [x] Create AccountsController (src/accounts/accounts.controller.ts)
- [x] Create AccountsService (src/accounts/accounts.service.ts)

## Deposits Module
- [x] Create DepositsModule (src/deposits/deposits.module.ts)
- [x] Create DepositsController (src/deposits/deposits.controller.ts)
- [x] Create DepositsService (src/deposits/deposits.service.ts)
- [x] Create CreateDepositDto (src/deposits/dto/create-deposit.dto.ts)

## Withdrawals Module
- [x] Create WithdrawalsModule (src/withdrawals/withdrawals.module.ts)
- [x] Create WithdrawalsController (src/withdrawals/withdrawals.controller.ts)
- [x] Create WithdrawalsService (src/withdrawals/withdrawals.service.ts)
- [x] Create CreateWithdrawalDto (src/withdrawals/dto/create-withdrawal.dto.ts)

## App Module
- [x] Update AppModule to import AccountsModule, DepositsModule, WithdrawalsModule

## Admin Module Updates
- [x] Update AdminService to handle deposits and withdrawals
- [x] Update AdminController to add deposits/withdrawals endpoints
- [x] Update AdminModule to include Deposit and Withdrawal entities
