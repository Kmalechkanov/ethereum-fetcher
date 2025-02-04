import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Transaction } from './transaction.entity';
import { UserTransaction } from './user-transaction.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 36, unique: true })
  username: string;

  @Column({ type: 'varchar' })
  password: string;

  @OneToMany(() => UserTransaction, (userTransaction) => userTransaction.user)
  userTransactions: UserTransaction[];

  get transactions(): Transaction[] {
    return this.userTransactions.map((userTransaction) => userTransaction.transaction);
  }
}