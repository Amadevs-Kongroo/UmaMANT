export class Race {
  constructor(data) {
    this.id = data.id
    this.turnNumber = data.turn_number
    this.year = data.year
    this.month = data.month
    this.name = data.name
    this.location = data.location
    this.hasKeyword = Boolean(data.has_keyword)
    this.keywordText = data.keyword_text
    this.isRerun = Boolean(data.is_rerun)
    this.originalDate = data.original_date
  }

  matchesBonus(bonus) {
    switch (bonus.requirement_type) {
      case 'keyword':
        return this.hasKeyword && this.keywordText === bonus.requirement_value
      case 'location':
        return this.location === bonus.requirement_value
      case 'combination':
        return false
      default:
        return false
    }
  }

  static fromDb(row) {
    return new Race(row)
  }
}
