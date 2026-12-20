import { NotFoundError } from "routing-controllers";
import { Service } from "typedi";
import { In, Repository } from "typeorm";
import {
  CreateSubCategoryDto,
  UpdateSubCategoryDto,
} from "../Dtos/SubCategoryDto";
import { fileValidationError } from "../helpers/fileValidationError";
import { SubCategory } from "../Models/SubCategory";
import { InjectRepository } from "../Utils/decorators/InjectRepository";

@Service()
export class SubCategoryService {
  constructor(
    @InjectRepository(SubCategory)
    private SubCategoryRepository: Repository<SubCategory>,
  ) {}

  async getAll() {
    return await this.SubCategoryRepository.find({
      relations: {
        category: true,
      },
      order: {
        id: "DESC",
      },
    });
  }

  async getOneBy(fieldName: string, value: number | string) {
    return await this.SubCategoryRepository.findOne({
      where: {
        [fieldName]: value,
      },
    });
  }

  async create(data: CreateSubCategoryDto, image: Express.Multer.File) {
    if (!image) {
      throw fileValidationError({
        property: "image",
        constraint: "isNotEmpty",
        message: "Image should not be empty.",
      });
    }
    let subcategory = this.SubCategoryRepository.create({
      ...data,
    });
    return await this.SubCategoryRepository.save(subcategory);
  }

  async update(
    paramId: number,
    data: UpdateSubCategoryDto,
    image: Express.Multer.File,
  ) {
    const { id, ...rest } = data;
    let subcategory = await this.getOneBy("id", paramId);
    if (!subcategory) throw new NotFoundError("SubCategory not found by id");

    return await this.SubCategoryRepository.update({ id: paramId }, rest);
  }

  async delete(paramId: number) {
    return await this.SubCategoryRepository.delete({ id: paramId });
  }

  async statusChange(data: { ids: number[]; status: string }) {
    return await this.SubCategoryRepository.update(
      { id: In(data.ids) },
      { status: data.status },
    );
  }
}
