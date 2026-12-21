import {
  Body,
  Delete,
  Get,
  JsonController,
  Param,
  Post,
  Put,
} from "routing-controllers";
import { Inject, Service } from "typedi";
import {
  CreateVariationDto,
  UpdateVariationDto,
} from "../Dtos/VariationDto";
import { VariationService } from "./../Services/VariationService";

@JsonController("/admin/variations")
@Service()
export class VariationController {
  constructor(@Inject() private VariationService: VariationService) {}

  @Get("/")
  getAll() {
    return this.VariationService.getAll();
  }

  @Post("/")
  create(@Body() body: CreateVariationDto) {
    return this.VariationService.create(body);
  }

  @Put("/:id")
  update(@Param("id") id: number, @Body() body: UpdateVariationDto) {
    return this.VariationService.update(id, body);
  }

  @Delete("/:id")
  delete(@Param("id") id: number) {
    return this.VariationService.delete(id);
  }

  @Post("/status-change")
  statusChange(@Body() body: { ids: number[]; status: number }) {
    return this.VariationService.statusChange(body);
  }
}
