import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LatihanModule } from './latihan/latihan.module';
import { Latihan2Module } from './latihan2/latihan2.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProdukModule } from './produk/produk.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal : true
    }),
    TypeOrmModule.forRootAsync({
      useFactory : async() => {
        const { typeOrmConfig } = await import('./config/typeorm.config.js');
        return typeOrmConfig;
      }
    }),
    
    
    LatihanModule, Latihan2Module, ProdukModule],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule { }
