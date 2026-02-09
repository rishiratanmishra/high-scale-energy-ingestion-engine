
import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity()
@Index(['vehicleId'])
@Index(['meterId'])   
export class DeviceMapping {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ unique: true })
  vehicleId: string;

  @Column({ unique: true })
  meterId: string;
}
