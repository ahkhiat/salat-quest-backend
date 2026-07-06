import { BadRequestException, PipeTransform } from '@nestjs/common'

export type TParseFormDataJsonOptions = {
  field: string
}

export class ParseFormDataJsonPipe implements PipeTransform {
  constructor(private options: TParseFormDataJsonOptions) {}

  transform(value: any) {
    if (value && typeof value === 'object') {
      Object.keys(value).forEach((key) => {
        if (value[key] === 'null') {
          value[key] = null
        }
      })
    }

    const field = this.options.field

    const raw = value[field]

    //cases where not string and null
    if (raw === null) {
      return value
    }
    if (typeof raw !== 'string') {
      return value
    }

    const fixed = raw.replace(/(\w+:)|(\w+ :)/g, (str) => {
      return `"${str.substring(0, str.length - 1)}":`
    })

    //try with error message
    try {
      value[field] = JSON.parse(fixed)
      return value
    } catch (_err) {
      throw new BadRequestException(`Invalid JSON in form-data field "${field}".`)
    }
  }
}
