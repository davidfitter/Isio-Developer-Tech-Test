class Item {
    constructor(name, sellIn, quality) {
        this.name = name;
        this.sellIn = sellIn;
        this.quality = quality;
    }
}

class GildedRose {
    constructor(items = []) {
        this.items = items;
    }
    updateQuality() {
        if (this.items === undefined || this.items === null) return;
        this.items.forEach((item) => {
            if (item.name == 'Sulfuras, Hand of Ragnaros') {
                // Requirements: 'Sulfuras', being a legendary item, never has to be sold or decreases in quality
                return;
            }
            item.sellIn -= 1;
            if (item.quality < 40 && item.quality > 0) {
                var newquality = item.quality;

                // RQUIREMENT: Once the sell by date has passed, quality degrades twice as fast
                // ONLY DEGRADES!
                var decreaseMultipler = item.sellIn < 0 ? 2 : 1;

                switch (item.name) {
                    case 'Aged Brie':
                        // REQUIREMENT: 'Aged Brie' actually increases in quality the older it gets
                        newquality += 1;
                        break;
                    case 'Backstage passes to a TAFKAL80ETC concert':
                        if (item.sellIn < 0) {
                            // REQUIREMENTS: quality drops to 0 after the concert
                            newquality = 0;
                            break;
                        }
                        newquality +=
                            item.sellIn < 3
                                // REQUIREMENTS: quality increases by 4 when there are 2 days or less;
                                ? 4
                                : item.sellIn < 8
                                    // REQUIREMENTS: quality increases by 3 when there are 7 days or less;
                                    ? 3
                                    // REQUIREMENTS: like aged brie, increases in quality as its sellIn value approaches;
                                    : 1;
                        break;
                    case 'Conjured Mana Cake':
                        // REQUIREMENTS: 'Conjured' items degrade in quality twice as fast as normal items
                        newquality -= (decreaseMultipler * 2);
                        break;
                    default:
                        newquality -= (decreaseMultipler * 1);
                        break;
                }
                item.quality = newquality;
            }


            if (item.quality > 40) {
                // REQUIREMENT: The quality of an item is never more than 40
                item.quality = 40;
            }

            if (item.quality < 0) {
                // REQUIREMENT: The quality of an item is never negative
                item.quality = 0;
            }
        })
        
        return this.items;
    }
}

module.exports = {
    Item,
    GildedRose
}
