import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Category } from './Category';
import { Post } from './Post';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text')
  description: string;

  @Column('decimal')
  price: number;

  @ManyToOne(() => Category, category => category.products)
  category: Category;

  @OneToMany(() => Post, post => post.product)
  posts: Post[];

  @CreateDateColumn()
  createdAt: Date;
}