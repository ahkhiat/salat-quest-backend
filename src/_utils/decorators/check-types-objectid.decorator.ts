import { applyDecorators } from '@nestjs/common'
import { Validate, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator'
import { Types } from 'mongoose'

@ValidatorConstraint({ name: 'Valid Types.ObjectId', async: false })
export class IsTypesObjectId implements ValidatorConstraintInterface {
  validate(value: string) {
    return !Types.ObjectId.isValid(value)
  }

  defaultMessage() {
    return 'Invalid string, Check that your id is legal'
  }
}

export const IsTypesObjectIdValidator = (args: string) => {
  return applyDecorators(Validate(IsTypesObjectId, [args]))
}
