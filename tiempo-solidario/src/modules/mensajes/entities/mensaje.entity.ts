import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Usuario } from '../../usuario/entities/usuario.entity';

@Entity()
export class Mensaje {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  mensaje: string;

  @CreateDateColumn()
  fecha: Date;

  @Column({ default: false })
  leido: boolean;

  @ManyToOne(() => Usuario)
  emisor: Usuario;

  @ManyToOne(() => Usuario)
  receptor: Usuario;
}