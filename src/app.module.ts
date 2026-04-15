import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    UserModule,
    TypeOrmModule.forRoot({
      type: 'mariadb',
      host: 'Localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'typeorm',
      synchronize: true,
      entities: ['dist/**/*.entity.js'],
    }),
  ],
})
export class AppModule {}
