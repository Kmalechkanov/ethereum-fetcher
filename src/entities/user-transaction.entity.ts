import { Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Transaction } from "./transaction.entity";
import { User } from "./user.entity";

@Entity()
export class UserTransaction {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.userTransactions)
  user: User;

  @ManyToOne(() => Transaction, (transaction) => transaction.transactionUsers)
  transaction: Transaction;
}