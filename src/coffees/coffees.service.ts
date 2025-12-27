import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { Coffee } from './entities/coffees.entity';
import { UpdateCoffeeDto } from './dto/update-coffee.dto/update-coffee.dto';

@Injectable()
export class CoffeesService {
    private Coffees: Coffee[] = [
        {
            id: 1,
            name: 'shipwreck Roast',
            brand: 'buddy brew',
            falvoers: ['chocolate', 'vanilla']
        }]


    findAll() {
        return this.Coffees;
    }

    findOne(id: String) {
        const exiset = this.Coffees.find(item => item.id === +id)
        if (!exiset) {
            throw new NotFoundException(`the coffees # ${id} is not found`)
        }
        return exiset
    }

    crete(creteNewCofees: any) {
        return this.Coffees.push(creteNewCofees)
    }

    update(id: string, updateCoffeDto: UpdateCoffeeDto) {
        const exiset = this.findOne(id)
        if (!exiset) {
            return "not found"
        }
        const UpdateCofee = {
            name: updateCoffeDto.name,
            brand: updateCoffeDto.brand,
            falvoers: updateCoffeDto.falvoers,
        }
        return UpdateCofee
    }

    remove(id: string) {
        const CoffesIndex = this.Coffees.findIndex(item => item.id == +id)
        if (CoffesIndex >= 0) {
            this.Coffees.splice(CoffesIndex, 1)
        }
    }
}

