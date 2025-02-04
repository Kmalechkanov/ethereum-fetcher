import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserTransaction } from './user-transaction.entity';

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 66, unique: true })
  hash: string;

  @Column({ type: 'boolean' })
  status: number;

  @Column({ type: 'varchar', length: 66, nullable: true })
  blockHash: string | null;

  @Column({ type: 'bigint', nullable: true })
  blockNumber: number | null;

  @Column({ type: 'varchar', length: 42 })
  from: string;

  @Column({ type: 'varchar', length: 42, nullable: true })
  to: string | null;

  @Column({ type: 'varchar', length: 42, nullable: true })
  contractAddress: string | null;

  @Column({ type: 'int' })
  logsCount: number;

  @Column({ type: 'text' })
  input: string;

  @Column({ type: 'varchar', length: 78 })
  value: string;

  @OneToMany(()=> UserTransaction, (userTransaction) => userTransaction.transaction)
  transactionUsers: UserTransaction[];
}