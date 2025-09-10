import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';

@Controller('latihan')
export class LatihanController {
    //GET

    @Get('')
    getLatihan() {
        return {
            msg: 'success',
            mtd: 'GET',
        };
    }

    // GET dengan Parameter

    @Get('detail/:id')
    getDetail(@Param('id') id: string, @Param('kelas') kelas: string) {
        return {
            msg: 'success',
            mtd: 'GET',
            id: id,
            kelas: kelas,
        };
    }


    // Get dengan QueryString

    @Get('list')
    getList(@Query() query: any) {
        return {
            msg: 'success',
            mtd: 'GET',
            query: query,
        };
    }

    // Post

    @Post('create')
    createData(@Body() payload: any) {
        return {
            msg: 'success',
            mtd: 'POST',
            body: payload,
        };
    }
}