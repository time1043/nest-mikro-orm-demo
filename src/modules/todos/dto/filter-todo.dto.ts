import { PaginationDto } from '@/common/dto/pagination.dto'
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator'

enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export class FilterTodoDto extends PaginationDto {
  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder: SortOrder = SortOrder.ASC // default for id field

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  q?: string
}
