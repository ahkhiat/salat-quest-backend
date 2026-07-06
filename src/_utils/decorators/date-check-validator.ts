import { applyDecorators } from '@nestjs/common'
import { Validate, ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator'
import dayjs from 'dayjs'

@ValidatorConstraint({ name: 'CoherentDateRange', async: false })
export class CoherentDateRange implements ValidatorConstraintInterface {
  validate(propertyValue: string, args: ValidationArguments & { object: Record<string, any> }) {
    return dayjs(propertyValue).isBefore(dayjs(args.object[args.constraints[0]]))
  }

  defaultMessage() {
    return 'Invalid Dates, Check that your "from" date is before the "to" date'
  }
}

export const CoherentDateRangeValidator = (args: string) => {
  return applyDecorators(Validate(CoherentDateRange, [args]))
}
