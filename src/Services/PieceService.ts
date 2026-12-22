import { Service } from "typedi";
import { InjectRepository } from "../Utils/decorators/InjectRepository";
import { Piece } from "../Models/Piece";
import { In, Repository } from "typeorm";
import { CreatePieceDto, UpdatePieceDto } from "../Dtos/PieceDto";
import { NotFoundError } from "routing-controllers";

@Service()
export class PieceService {
  constructor(
    @InjectRepository(Piece)
    private PieceRepository: Repository<Piece>,
  ) {}

  async getAll() {
    return await this.PieceRepository.find({
      order: {
        id: "DESC",
      },
    });
  }

  async getOneBy(fieldName: string, value: number | string) {
    return await this.PieceRepository.findOne({
      where: {
        [fieldName]: value,
      },
    });
  }

  async create(data: CreatePieceDto) {
    const piece = this.PieceRepository.create({ ...data });
    return await this.PieceRepository.save(piece);
  }

  async update(paramId: number, data: UpdatePieceDto) {
    const { id, ...rest } = data;
    const findById = await this.getOneBy("id", paramId);
    if (!findById) throw new NotFoundError("Piece not found by id");
    return await this.PieceRepository.update({ id: paramId }, rest);
  }

  async delete(paramId: number) {
    return await this.PieceRepository.delete({ id: paramId });
  }

  async statusChange(data: { ids: number[]; status: number }) {
    return await this.PieceRepository.update(
      { id: In(data.ids) },
      { status: data.status },
    );
  }
}
