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
import { CreateWeightDto, UpdateWeightDto } from "../Dtos/WeightDto";
import { WeightService } from "./../Services/WeightService";

@JsonController("/admin/weights")
@Service()
export class WeightController {
  constructor(@Inject() private WeightService: WeightService) {}

  @Get("/")
  getAll() {
    return this.WeightService.getAll();
  }

  @Post("/")
  create(@Body() body: CreateWeightDto) {
    return this.WeightService.create(body);
  }

  @Put("/:id")
  update(@Param("id") id: number, @Body() body: UpdateWeightDto) {
    return this.WeightService.update(id, body);
  }

  @Delete("/:id")
  delete(@Param("id") id: number) {
    return this.WeightService.delete(id);
  }

  @Post("/status-change")
  statusChange(@Body() body: { ids: number[]; status: number }) {
    return this.WeightService.statusChange(body);
  }
}
