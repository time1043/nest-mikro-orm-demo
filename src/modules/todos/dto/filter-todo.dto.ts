import { IsEnum, IsInt, IsOptional } from 'class-validator'

enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export class FilterTodoDto {
  @IsInt()
  @IsOptional()
  page?: number

  @IsInt()
  @IsOptional()
  limit?: number // count

  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder?: SortOrder // default for id field

  // @IsEnum(['asc', 'desc'])
  // @IsOptional()
  // sortOrder?: 'asc' | 'desc';
}
