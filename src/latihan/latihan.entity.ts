import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Latihan extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    title: string;
    @Column()
    name: string;
    @Column()
    kelas: string;
    @Column()
    umur: number;
    @Column()
    alamat: string;
    @Column()
    pekerjaan: string;
    @Column()
    hobi: string;
    @Column()
    status: string;
    @Column({
        nullable: true,
    })
    updated_at: string;
}
