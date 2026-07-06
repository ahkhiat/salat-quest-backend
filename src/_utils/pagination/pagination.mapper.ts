import { PaginatedQueryDto } from '../dto/requests/paginated-query.dto'
import { PaginationDto } from './pagination.dto'

export const toPaginatedDto = <T, K>(
  items: T[],
  paginatedQueryDto: PaginatedQueryDto,
  totalItemsCount: number,
  mapper: (item: T) => K,
): PaginationDto<K[]> => {
  const mappedData = items.map(mapper)
  return new PaginationDto(mappedData, paginatedQueryDto, totalItemsCount)
}
