import { Item, GildedRose } from '../app/gilded-rose';

describe('Gilded Rose', () => {
    const gildedRoseTestCases = [
        { name: 'Cheesy Beezy', inputSellIn: 10, expectedSellInByDays: [9, 8, 7], inputQuality: 20, expectedQualityByDays: [19, 18, 17] },
        { name: 'Aged Brie', inputSellIn: 10, expectedSellInByDays: [9, 8, 7], inputQuality: 38, expectedQualityByDays: [39, 40, 40] },
        { name: 'Sulfuras, Hand of Ragnaros', inputSellIn: -1, expectedSellInByDays: [-1, -1, -1], inputQuality: 80, expectedQualityByDays: [80, 80, 80] },
        { name: 'Backstage passes to a TAFKAL80ETC concert', inputSellIn: 9, expectedSellInByDays: [8, 7, 6], inputQuality: 30, expectedQualityByDays: [31, 34, 37] },
        { name: 'Backstage passes to a TAFKAL80ETC concert', inputSellIn: 3, expectedSellInByDays: [2, 1, 0], inputQuality: 35, expectedQualityByDays: [39, 40, 40] },
        { name: 'Backstage passes to a TAFKAL80ETC concert', inputSellIn: 1, expectedSellInByDays: [0, -1, -2], inputQuality: 1, expectedQualityByDays: [5, 0, 0] },
        { name: 'Backstage passes to a TAFKAL80ETC concert', inputSellIn: 0, expectedSellInByDays: [-1, -2, -3], inputQuality: 20, expectedQualityByDays: [0, 0, 0] },
        { name: 'Conjured Mana Cake', inputSellIn: 3, expectedSellInByDays: [2, 1, 0], inputQuality: 5, expectedQualityByDays: [3, 1, 0] },
        { name: 'Conjured Mana Cake', inputSellIn: 1, expectedSellInByDays: [0, -1, -2], inputQuality: 15, expectedQualityByDays: [13, 9, 5] },
        { name: 'foo', inputSellIn: 0, expectedSellInByDays: [-1, -2, -3], inputQuality: 0, expectedQualityByDays: [0, 0, 0] }
    ];

    it('example test', () => {
        const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
        let items = gildedRose.updateQuality() as Array<Item>;
        expect(items[0].name).toBe('foo');
    });

    it("should update values with 3 days test", function () {
        gildedRoseTestCases.forEach(item => {
            const gildedRose = new GildedRose([new Item(item.name, item.inputSellIn, item.inputQuality)]);

            // take 3 days
            for (let i = 0; i < 3; i++) {
                const items = gildedRose.updateQuality() as Array<Item>;
                expect(items[0].name).toBe(item.name);
                expect(items[0].sellIn).toBe(item.expectedSellInByDays[i]);
                expect(items[0].quality).toBe(item.expectedQualityByDays[i]);
            }
        });
    });
});
