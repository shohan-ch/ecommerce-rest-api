import { Service } from "typedi";
import { InjectRepository } from "../Utils/decorators/InjectRepository";
import { Weight } from "../Models/Weight";
import { In, Repository } from "typeorm";
import { CreateWeightDto, UpdateWeightDto } from "../Dtos/WeightDto";
import { NotFoundError } from "routing-controllers";

@Service()
export class WeightService {
  constructor(
    @InjectRepository(Weight)
    private WeightRepository: Repository<Weight>,
  ) {}

  async getAll() {
    return await this.WeightRepository.find({
      order: {
        id: "DESC",
      },
    });
  }

  async getOneBy(fieldName: string, value: number | string) {
    return await this.WeightRepository.findOne({
      where: {
        [fieldName]: value,
      },
    });
  }

  async create(data: CreateWeightDto) {
    const weight = this.WeightRepository.create({ ...data });
    return await this.WeightRepository.save(weight);
  }

  async update(paramId: number, data: UpdateWeightDto) {
    const { id, ...rest } = data;
    const findById = await this.getOneBy("id", paramId);
    if (!findById) throw new NotFoundError("Weight not found by id");
    return await this.WeightRepository.update({ id: paramId }, rest);
  }

  async delete(paramId: number) {
    return await this.WeightRepository.delete({ id: paramId });
  }

  async statusChange(data: { ids: number[]; status: number }) {
    return await this.WeightRepository.update(
      { id: In(data.ids) },
      { status: data.status },
    );
  }
}
