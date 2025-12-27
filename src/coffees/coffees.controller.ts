import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { CoffeesService } from './coffees.service';
import { CreateCoffeeDto } from './dto/create-coffee.dto/create-coffee.dto';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto';

@Controller('coffees')
export class CoffeesController {
    constructor(private readonly coffeesService: CoffeesService) { }
    @Get('')
    findAllCoffes() {
        return this.coffeesService.findAll()
    }
    @Get(`:id`)
    findOneCoofe(@Param(`id`) id: string) {
        return this.coffeesService.findOne(id)
    }
    @Post('')
    creteNewCofees(@Body() createCoffeeDto: CreateCoffeeDto) {
        return this.coffeesService.crete(createCoffeeDto)
    }
    @Patch('/:id')
    UpdateCofees(@Param('id') id: string, @Body() updateCoffeeDto: UpdateCoffeeDto) {
        return this.coffeesService.update(id, updateCoffeeDto)
    }
    @Delete('/:id')
    removeCofees(@Param('id') id: string) {
        return this.coffeesService.remove(id)
    }

}
