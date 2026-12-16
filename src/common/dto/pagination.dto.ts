import { IsInt, IsOptional, IsPositive } from 'class-validator'

export class PaginationDto {
  @IsPositive()
  @IsInt()
  @IsOptional()
  page: number = 1

  // // It should be constant from .env
  // @IsPositive()
  // @IsInt()
  // @IsOptional()
  // limit: number = 5 // count
}
