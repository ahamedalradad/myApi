import { Entity, Column} from 'typeorm';
@Entity()
export class User {
  @Column({ primary: true, generated: 'uuid' })
  id: string;
  @Column()
  userName: string;
  @Column()
  password: string;
}
