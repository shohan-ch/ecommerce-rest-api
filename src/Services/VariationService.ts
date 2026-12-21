import { Service } from "typedi";
import { InjectRepository } from "../Utils/decorators/InjectRepository";
import { Variation } from "../Models/Variation";
import { In, Repository } from "typeorm";
import { CreateVariationDto, UpdateVariationDto } from "../Dtos/VariationDto";
import { NotFoundError } from "routing-controllers";

@Service()
export class VariationService {
  constructor(
    @InjectRepository(Variation)
    private VariationRepository: Repository<Variation>,
  ) {}

  async getAll() {
    return await this.VariationRepository.find({
      order: {
        id: "DESC",
      },
    });
  }

  async getOneBy(fieldName: string, value: number | string) {
    return await this.VariationRepository.findOne({
      where: {
        [fieldName]: value,
      },
    });
  }

  async create(data: CreateVariationDto) {
    let variation = this.VariationRepository.create({ ...data });
    return await this.VariationRepository.save(variation);
  }

  async update(paramId: number, data: UpdateVariationDto) {
    const { id, ...rest } = data;
    let findById = await this.getOneBy("id", paramId);
    if (!findById) throw new NotFoundError("Variation not found by id");
    return await this.VariationRepository.update({ id: paramId }, rest);
  }

  async delete(paramId: number) {
    return await this.VariationRepository.delete({ id: paramId });
  }

  async statusChange(data: { ids: number[]; status: number }) {
    return await this.VariationRepository.update(
      { id: In(data.ids) },
      { status: data.status },
    );
  }
}
