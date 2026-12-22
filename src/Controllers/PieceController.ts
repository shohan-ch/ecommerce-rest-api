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
import { CreatePieceDto, UpdatePieceDto } from "../Dtos/PieceDto";
import { PieceService } from "./../Services/PieceService";

@JsonController("/admin/pieces")
@Service()
export class PieceController {
  constructor(@Inject() private PieceService: PieceService) {}

  @Get("/")
  getAll() {
    return this.PieceService.getAll();
  }

  @Post("/")
  create(@Body() body: CreatePieceDto) {
    return this.PieceService.create(body);
  }

  @Put("/:id")
  update(@Param("id") id: number, @Body() body: UpdatePieceDto) {
    return this.PieceService.update(id, body);
  }

  @Delete("/:id")
  delete(@Param("id") id: number) {
    return this.PieceService.delete(id);
  }

  @Post("/status-change")
  statusChange(@Body() body: { ids: number[]; status: number }) {
    return this.PieceService.statusChange(body);
  }
}
